"""Export the Flask landing page for static hosting: python build_static.py."""

from pathlib import Path
import shutil

from app import app


def build():
    root = Path(__file__).resolve().parent
    output = root / "dist"
    if output.exists():
        shutil.rmtree(output)
    output.mkdir()

    with app.test_client() as client:
        response = client.get("/")
        if response.status_code != 200:
            raise RuntimeError(f"Landing page returned {response.status_code}")
        (output / "index.html").write_bytes(response.data)

    asset_path = app.static_url_path.lstrip("/")
    shutil.copytree(root / "static", output / asset_path)
    for filename in ("robots.txt", "sitemap.xml", "favicon.svg"):
        source = root / "static" / filename
        if source.is_file():
            shutil.copy2(source, output / filename)
    print("Static site built in dist/")


if __name__ == "__main__":
    build()
