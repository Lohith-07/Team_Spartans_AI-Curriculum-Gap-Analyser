import pdfplumber
import io

def extract_text_from_file(file_content: bytes, filename: str) -> str:
    """
    Extracts text from a given file content. Supports PDF and TXT.
    """
    text = ""
    if filename.lower().endswith(".pdf"):
        try:
            with pdfplumber.open(io.BytesIO(file_content)) as pdf:
                for page in pdf.pages:
                    extracted = page.extract_text()
                    if extracted:
                        text += extracted + "\n"
        except Exception as e:
            raise ValueError(f"Error reading PDF file: {str(e)}")
    elif filename.lower().endswith(".txt"):
        try:
            text = file_content.decode("utf-8")
        except UnicodeDecodeError:
            try:
                text = file_content.decode("latin-1")
            except Exception as e:
                raise ValueError(f"Error reading TXT file: {str(e)}")
    else:
        raise ValueError("Unsupported file type. Only PDF and TXT are supported.")
    
    return clean_text(text)

def clean_text(text: str) -> str:
    """
    Cleans up the extracted text (removes extra spaces, newlines).
    """
    # Simply replace multiple whitespaces with a single space
    import re
    text = re.sub(r'\s+', ' ', text).strip()
    return text
