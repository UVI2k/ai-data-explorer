import openai

def generate_sql(question):

    prompt = f"""
    Convert the following question to SQL:

    Question: {question}
    """

    response = openai.ChatCompletion.create(
        model="gpt-4",
        messages=[{"role":"user","content":prompt}]
    )

    return response.choices[0].message.content