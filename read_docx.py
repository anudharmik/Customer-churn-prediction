import zipfile
import xml.etree.ElementTree as ET
import sys

def read_docx(file_path, output_path):
    try:
        with zipfile.ZipFile(file_path) as docx:
            xml_content = docx.read('word/document.xml')
            tree = ET.fromstring(xml_content)
            
            namespaces = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
            paragraphs = tree.findall('.//w:p', namespaces)
            
            with open(output_path, 'w', encoding='utf-8') as f:
                for p in paragraphs:
                    texts = p.findall('.//w:t', namespaces)
                    p_text = ''.join([t.text for t in texts if t.text])
                    if p_text:
                        f.write(p_text + '\n')
                        
    except Exception as e:
        print(f"Error reading docx: {e}")

if __name__ == '__main__':
    if len(sys.argv) > 2:
        read_docx(sys.argv[1], sys.argv[2])
    else:
        print("Please provide input and output paths")
