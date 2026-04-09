import json
import re
import os

html_file = r"E:\Downloads\ecommerce_churn_detailed_workflow.html"
out_file = r"e:\dsp mini project\public\ecommerce_churn_workflow.ipynb"

os.makedirs(os.path.dirname(out_file), exist_ok=True)

with open(html_file, 'r', encoding='utf-8') as f:
    text = f.read()

# Extract the phases array content between the script tags
script_match = re.search(r'<script>(.*?)</script>', text, re.DOTALL)
script_content = script_match.group(1)

# Extract each phase block
phase_pattern = re.compile(
    r'num:"(\d+)",\s*title:"([^"]+)".*?content:\s*`(.*?)`',
    re.DOTALL
)

phases = phase_pattern.findall(script_content)

cells = []

# Title cell
cells.append({
    "cell_type": "markdown",
    "metadata": {},
    "source": ["# E-Commerce Churn Prediction Workflow\n",
               "\n",
               "A detailed, step-by-step workflow for building an e-commerce customer churn prediction model.\n"]
})

def decode_html(s):
    """Decode HTML entities"""
    s = s.replace('&gt;', '>')
    s = s.replace('&lt;', '<')
    s = s.replace('&amp;', '&')
    s = s.replace('&#x27;', "'")
    s = s.replace('&quot;', '"')
    return s

def strip_tags(s):
    """Remove HTML tags"""
    return re.sub(r'<[^>]+>', '', s).strip()

def extract_code_blocks(content):
    """Extract code blocks from wf-code divs"""
    return re.findall(r'<div class="wf-code">(.*?)</div>', content, re.DOTALL)

for num, title, content in phases:
    # Phase heading
    cells.append({
        "cell_type": "markdown",
        "metadata": {},
        "source": [f"## Phase {num}: {title}\n"]
    })

    # Process content sequentially by splitting on div boundaries
    # We'll use a more robust approach: find all divs in order
    div_pattern = re.compile(r'<div class="(wf-\w+)"[^>]*>(.*?)</div>', re.DOTALL)
    
    for match in div_pattern.finditer(content):
        cls = match.group(1)
        inner = match.group(2)
        
        if cls == 'wf-step':
            text = decode_html(strip_tags(inner)).strip()
            if text:
                cells.append({
                    "cell_type": "markdown",
                    "metadata": {},
                    "source": [f"{text}\n"]
                })
        
        elif cls == 'wf-sub':
            text = decode_html(strip_tags(inner)).strip()
            if text:
                cells.append({
                    "cell_type": "markdown",
                    "metadata": {},
                    "source": [f"### {text}\n"]
                })
        
        elif cls == 'wf-code':
            code = decode_html(inner).strip()
            if code:
                source_lines = [line + '\n' for line in code.split('\n')]
                if source_lines:
                    source_lines[-1] = source_lines[-1].rstrip('\n')
                cells.append({
                    "cell_type": "code",
                    "execution_count": None,
                    "metadata": {},
                    "outputs": [],
                    "source": source_lines
                })

        elif cls == 'wf-tip':
            text = decode_html(strip_tags(inner)).strip()
            if text:
                cells.append({
                    "cell_type": "markdown",
                    "metadata": {},
                    "source": [f"> **💡 TIP:** {text}\n"]
                })

        elif cls == 'wf-warn':
            text = decode_html(strip_tags(inner)).strip()
            if text:
                cells.append({
                    "cell_type": "markdown",
                    "metadata": {},
                    "source": [f"> **⚠️ WARNING:** {text}\n"]
                })

notebook = {
    "cells": cells,
    "metadata": {
        "kernelspec": {
            "display_name": "Python 3",
            "language": "python",
            "name": "python3"
        },
        "language_info": {
            "name": "python",
            "version": "3.10.0"
        },
        "colab": {
            "provenance": [],
            "name": "E-Commerce Churn Prediction Workflow"
        }
    },
    "nbformat": 4,
    "nbformat_minor": 4
}

with open(out_file, 'w', encoding='utf-8') as f:
    json.dump(notebook, f, indent=1, ensure_ascii=False)

print(f"Notebook generated successfully at {out_file}")
print(f"Total cells: {len(cells)}")
