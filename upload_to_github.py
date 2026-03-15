import os
import base64
import requests
from pathlib import Path

# GitHub API 配置
GITHUB_TOKEN = os.environ.get('GITHUB_TOKEN', '')
OWNER = 'program-li'
REPO = 'qrcode-generator'
BRANCH = 'main'

# 文件列表
FILES_DIR = Path(r'C:\Users\Administrator\.openclaw\workspace\qrcode-generator')
FILES_TO_UPLOAD = [
    'index.html',
    'style.css',
    'app.js',
    'qrcode.min.js',
    'README.md',
    'LICENSE',
]

def upload_file(filename, content, message="Upload file"):
    """上传单个文件到 GitHub"""
    url = f'https://api.github.com/repos/{OWNER}/{REPO}/contents/{filename}'
    headers = {
        'Authorization': f'token {GITHUB_TOKEN}',
        'Accept': 'application/vnd.github.v3+json',
    }
    
    # 检查文件是否已存在
    response = requests.get(url, headers=headers)
    sha = None
    if response.status_code == 200:
        sha = response.json()['sha']
    
    # 上传文件
    data = {
        'message': message,
        'content': base64.b64encode(content).decode('utf-8'),
        'branch': BRANCH,
    }
    if sha:
        data['sha'] = sha
    
    response = requests.put(url, headers=headers, json=data)
    if response.status_code in [200, 201]:
        print(f'✅ Uploaded: {filename}')
        return True
    else:
        print(f'❌ Failed: {filename} - {response.text}')
        return False

def main():
    if not GITHUB_TOKEN:
        print('❌ Error: GITHUB_TOKEN not set')
        print('Please set environment variable: set GITHUB_TOKEN=your_token')
        return
    
    for filename in FILES_TO_UPLOAD:
        filepath = FILES_DIR / filename
        if filepath.exists():
            with open(filepath, 'rb') as f:
                content = f.read()
            upload_file(filename, content)
        else:
            print(f'⚠️  File not found: {filename}')
    
    # 上传 assets 文件夹
    assets_dir = FILES_DIR / 'assets'
    if assets_dir.exists():
        for filepath in assets_dir.iterdir():
            if filepath.is_file():
                filename = f'assets/{filepath.name}'
                with open(filepath, 'rb') as f:
                    content = f.read()
                upload_file(filename, content)

if __name__ == '__main__':
    main()
