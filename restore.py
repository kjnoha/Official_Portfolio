import json
import os
import re

log_path = r"C:\Users\KJ NOHA\.gemini\antigravity-ide\brain\28e3dd03-33e8-462b-9a5d-c5b3b55028c8\.system_generated\logs\transcript.jsonl"
workspace_dir = r"d:\Project\Official portfolio"

restored_files = set()

def restore_from_view_file(content_str, filepath):
    if filepath in restored_files:
        return
    # The content is formatted as:
    # Created At...
    # File Path: ...
    # Total Lines: ...
    # ...
    # 1: code...
    # 2: code...
    # The above content shows...
    lines = content_str.split('\n')
    extracted = []
    in_code = False
    for line in lines:
        if line.startswith('The following code has been modified'):
            in_code = True
            continue
        if line.startswith('The above content shows'):
            in_code = False
            continue
        if in_code:
            # Match "1: ", "10: ", etc.
            match = re.match(r'^\d+:\s?(.*)$', line)
            if match:
                extracted.append(match.group(1))
            else:
                if line.strip() == "":
                    extracted.append("")
    
    if extracted:
        # Write to file
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write('\n'.join(extracted) + '\n')
        restored_files.add(filepath)
        print(f"Restored {filepath} from VIEW_FILE")

with open(log_path, 'r', encoding='utf-8') as f:
    for line in f:
        try:
            data = json.loads(line)
            if data.get('type') == 'VIEW_FILE' and data.get('status') == 'DONE':
                content = data.get('content', '')
                # Extract file path
                match = re.search(r'File Path:\s*`file:///(.*?)`', content)
                if match:
                    filepath = match.group(1).replace('%20', ' ')
                    # Convert something like d:/Project/... to d:\Project\...
                    filepath = os.path.normpath(filepath)
                    if filepath.startswith("d:\\Project\\Official portfolio"):
                        restore_from_view_file(content, filepath)
        except Exception as e:
            pass

print(f"Total files restored: {len(restored_files)}")
