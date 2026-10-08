"""Download a LAM chat-avatar export, verify it, repack with a matching folder name, and install it in the demo.

Usage: python tools/install_avatar.py <Name> <zip-file-name-or-url>
  e.g. python tools/install_avatar.py Arjun chatting_avatar_20261009002449.zip

Some ISP DNS resolvers return a wrong address for Alibaba's storage host, so the host is pinned to the address
Google DNS returns (resolved at run time).
"""
import subprocess, sys, zipfile, tempfile, pathlib, socket, re

HOST = "virutalbuy-public.oss-cn-hangzhou.aliyuncs.com"
BASE = f"https://{HOST}/share/aigc3d/LAM_Chatting_Avatar/"
OUT = pathlib.Path(__file__).resolve().parent.parent / "demo" / "public" / "avatars"
REQUIRED = {"skin.glb", "animation.glb", "offset.ply", "vertex_order.json"}


def resolve_via_google(host):
    out = subprocess.run(["nslookup", host, "8.8.8.8"], capture_output=True, text=True).stdout
    addrs = re.findall(r"Address:\s+(\d+\.\d+\.\d+\.\d+)", out)
    if not addrs:
        raise SystemExit("could not resolve host via 8.8.8.8")
    return addrs[-1]


def main(name, src):
    if not re.fullmatch(r"[A-Za-z][A-Za-z0-9_-]*", name):
        raise SystemExit("bad name")
    url = src if src.startswith("https://") else BASE + src
    if not url.startswith(BASE):
        raise SystemExit("refusing to download from outside the LAM export storage")
    tmp = pathlib.Path(tempfile.mkdtemp()) / "dl.zip"
    ip = resolve_via_google(HOST)
    subprocess.run(["curl", "-sS", "--max-time", "180", "--resolve", f"{HOST}:443:{ip}", "-o", str(tmp), url], check=True)
    z = zipfile.ZipFile(tmp)
    if z.testzip() is not None:
        raise SystemExit("corrupt zip")
    files = {pathlib.PurePosixPath(i.filename).name for i in z.infolist() if not i.is_dir()}
    missing = REQUIRED - files
    if missing:
        raise SystemExit(f"missing files: {missing}")
    OUT.mkdir(parents=True, exist_ok=True)
    dest = OUT / f"{name}.zip"
    with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED) as out:
        out.writestr(f"{name}/", b"")  # the renderer requires an explicit folder entry
        for i in z.infolist():
            if i.is_dir():
                continue
            out.writestr(f"{name}/{pathlib.PurePosixPath(i.filename).name}", z.read(i))
    print(f"installed {dest} ({dest.stat().st_size} bytes)")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    main(sys.argv[1], sys.argv[2])
