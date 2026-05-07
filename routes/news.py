import urllib.request
import xml.etree.ElementTree as ET
import re
import logging
from datetime import datetime
from fastapi import APIRouter, HTTPException
from models.schemas import NewsResponse, NewsArticle

router = APIRouter()
logger = logging.getLogger(__name__)

# Simple in-memory cache
news_cache = {}

def clean_html(text):
    """Remove HTML tags from string."""
    if not text:
        return ""
    return re.sub('<[^<]+?>', '', text)

def fetch_rss(category: str):
    """Fetch and parse Google News RSS."""
    queries = {
        "Elections": "India+election+2026",
        "ECI Updates": "Election+Commission+India",
        "Politics": "India+politics+2026",
        "Voter Rights": "voter+registration+India"
    }
    
    query = queries.get(category, "India+election+voting+ECI")
    url = f"https://news.google.com/rss/search?q={query}&hl=en-IN&gl=IN&ceid=IN:en"
    
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            xml_data = response.read()
            
        root = ET.fromstring(xml_data)
        articles = []
        
        for item in root.findall('.//item')[:20]:
            title = item.find('title').text if item.find('title') is not None else "No Title"
            link = item.find('link').text if item.find('link') is not None else ""
            pub_date = item.find('pubDate').text if item.find('pubDate') is not None else ""
            source = item.find('source').text if item.find('source') is not None else "Google News"
            description = item.find('description').text if item.find('description') is not None else ""
            
            articles.append(NewsArticle(
                title=title,
                url=link,
                source=source,
                published_at=pub_date,
                description=clean_html(description),
                category=category
            ))
            
        return articles
    except Exception as e:
        logger.error(f"Error fetching news: {e}")
        return []

@router.get("/", response_model=NewsResponse)
async def get_news(category: str = "Elections"):
    """Get news for a category with 15-minute caching."""
    now = datetime.now()
    
    if category in news_cache:
        cached_data, timestamp = news_cache[category]
        if (now - timestamp).total_seconds() < 900: # 15 minutes
            return NewsResponse(
                articles=cached_data,
                fetched_at=timestamp.isoformat(),
                category=category
            )
            
    articles = fetch_rss(category)
    if not articles and category in news_cache:
        # Fallback to expired cache if fetch fails
        cached_data, timestamp = news_cache[category]
        return NewsResponse(
            articles=cached_data,
            fetched_at=timestamp.isoformat(),
            category=category
        )
        
    news_cache[category] = (articles, now)
    return NewsResponse(
        articles=articles,
        fetched_at=now.isoformat(),
        category=category
    )
