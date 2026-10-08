import { defineConfig } from 'vite';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { spawn } from 'node:child_process';

const nm = (p: string) => path.resolve(__dirname, 'node_modules', p);

// The library source lives outside this folder, so point its bare imports at our node_modules.
// Serves the list of avatar zips in public/avatars so new ones show up without code changes.
const avatarList = () => ({
  name: 'avatar-list',
  configureServer(server: any) {
    server.middlewares.use('/avatars.json', (_req: any, res: any) => {
      const names = fs.readdirSync(path.resolve(__dirname, 'public/avatars')).filter((f) => f.endsWith('.zip')).map((f) => f.slice(0, -4));
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(names));
    });
  },
});

// Local text-to-speech through Windows SAPI so typed text can drive the lips (browser speechSynthesis cannot be captured).
const ttsPlugin = () => ({
  name: 'local-tts',
  configureServer(server: any) {
    server.middlewares.use('/tts', (req: any, res: any) => {
      let body = '';
      req.on('data', (c: any) => (body += c));
      req.on('end', () => {
        try {
          const { text, voice } = JSON.parse(body || '{}');
          if (!text || String(text).length > 1000) { res.statusCode = 400; return res.end('text required (max 1000 chars)'); }
          const out = path.join(os.tmpdir(), `tts_${Date.now()}.wav`);
          const script = "Add-Type -AssemblyName System.Speech; $s=New-Object System.Speech.Synthesis.SpeechSynthesizer; " +
            "try { $s.SelectVoice($env:TTS_VOICE) } catch {}; $s.Rate=0; $s.SetOutputToWaveFile($env:TTS_OUT); $s.Speak($env:TTS_TEXT); $s.Dispose()";
          const ps = spawn('powershell', ['-NoProfile', '-Command', script], {
            env: { ...process.env, TTS_TEXT: String(text), TTS_VOICE: String(voice || 'Microsoft Zira Desktop'), TTS_OUT: out },
          });
          ps.on('close', () => {
            if (!fs.existsSync(out)) { res.statusCode = 500; return res.end('tts failed'); }
            res.setHeader('Content-Type', 'audio/wav');
            res.end(fs.readFileSync(out));
            fs.unlink(out, () => {});
          });
        } catch { res.statusCode = 400; res.end('bad request'); }
      });
    });
  },
});

export default defineConfig({
  plugins: [avatarList(), ttsPlugin()],
  resolve: {
    alias: {
      '@lib': path.resolve(__dirname, '../gsplat-talkinghead/src'),
      'onnxruntime-web': nm('onnxruntime-web'),
      '@myned-ai/gsplat-flame-avatar-renderer': nm('@myned-ai/gsplat-flame-avatar-renderer'),
      three: nm('three'),
      jszip: nm('jszip'),
    },
  },
  server: { fs: { allow: ['..'] } },
  optimizeDeps: { exclude: ['onnxruntime-web'] },
});
