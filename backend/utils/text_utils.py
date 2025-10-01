from textblob import TextBlob

def analyze_text(content):
    blob = TextBlob(content)
    sentiment = blob.sentiment
    keywords = list(set(blob.noun_phrases))

    return {
        'sentiment': {
            'polarity': sentiment.polarity,
            'subjectivity': sentiment.subjectivity
        },
        'keywords': keywords[:5]  # Top 5 keywords
    }
