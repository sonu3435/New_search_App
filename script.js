const apiKey = '906a960814954fc6967587c6c005b97e';


const blogContainer = document.getElementById('blog-container');
const searchField = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');

async function fetchRandomNews() {
    try {

        const apiUrl = `https://newsapi.org/v2/top-headlines?sources=techcrunch&pageSize=10&apiKey=${apiKey}`;
        const response = await fetch(apiUrl);
        const data = await response.json();
        return data.articles;
    }
    catch (error) {
        console.error('Error fetching Random news:', error);
        return []
    }
}

searchButton.addEventListener('click', async () => {
    const query = searchField.value.trim();
    if (query !== "") {
        try {

            const articles = await fetchNewsQuery(query);
            displayBlogs(articles);
        }
        catch (erro) {
            console.log("Error fetching news by query:", error)
        }
    }
})

async function fetchNewsQuery(query) {
    try {

        const apiUrl = `https://newsapi.org/v2/everything?q=${query}&pageSize=100&apiKey=${apiKey}`;
        const response = await fetch(apiUrl);
        const data = await response.json();
        return data.articles;
    }
    catch (error) {
        console.error('Error fetching Random news:', error);
        return []
    }
}

function displayBlogs(articles) {
    blogContainer.innerHTML = '';
    articles.forEach((articles) => {
        const blogCard = document.createElement('div');
        blogCard.classList.add('blog-card');
        const img = document.createElement('img');
        img.src = articles.urlToImage || 'https://via.placeholder.com/150';
        img.alt = articles.title || 'Blog Image';
        const title = document.createElement('h2');
        const truncatedTitle = articles.title.length > 30 ? articles.title.slice(0, 30) + '...' : articles.title;
        title.textContent = truncatedTitle || 'No Title Available';
        const description = document.createElement('p');
        const truncatedDesc = articles.description.length > 120 ? articles.description.slice(0, 120) + '...' : asticles.description;
        description.textContent = truncatedDesc || 'No Description Available';

        blogCard.appendChild(img);
        blogCard.appendChild(title);
        blogCard.appendChild(description);
        blogCard.addEventListener('click', () => {
            window.open(articles.url, '_blank');
        })
        blogContainer.appendChild(blogCard);

    })
}

(async () => {
    try {
        const articles = await fetchRandomNews();
        displayBlogs(articles) // Uncomment this line to display blogs
    }
    catch (error) {
        console.error('Error in fetching random news:', error);
    }
})();