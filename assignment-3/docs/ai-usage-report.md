# AI Usage Report — Assignment 3

## Executive Summary

This document provides a comprehensive record of how AI tools were utilized throughout the development of my personal portfolio website. AI was used as a **learning and productivity tool**. 
Every piece of AI-generated code was reviewed, understood, modified, and integrated based on my design decisions and requirements.


This log documents **exact AI interactions** that influenced the project, including **prompt**, **output (trimmed if long)**, **my edits**, and **what I learned**. I used AI as a learning and drafting partner; I reviewed and adapted every result.

---

## 1. Tools Used

### Primary AI Tool

**Claude by Anthropic**

### Why Claude?

I chose Claude for several reasons:
1. **Explanation**: Provides detailed explanations with examples
2. **Iteration**: Good at understanding modification requests
3. **Learning Focus**: Encourages understanding over copy-paste

---

## 2. Detailed Use Cases

### Use Case 1: GitHub API Integration

**My Role**: Researched API, designed UI, chose data to display

#### What I Did First
1. **Analyzed JSON response** to understand data structure
2. **Decided on data to display**: 
   - Repository name (clickable link)
   - Description
   - Stars and forks count
   - Programming language
   - Last update date
   - Public OR Private status
3. **Created HTML structure** for the API section

#### Prompt to AI
```
I want to fetch my GitHub repositories using the GitHub API.
I've tested the endpoint and it works. I need help with:

- Fetch 6 most recent repos (sorted by update date)
- Display: name, description, stars, forks, language, update date

API endpoint: https://api.github.com/users/aleenalghamdi/repos

Here's my HTML structure:
<div id="githubRepos" class="api-container repos-grid"></div>
```

#### AI Output
The AI provided:
```javascript
async function fetchGitHubRepos(username = 'aleenalghamdi') {
    const response = await fetch(`https://api.github.com/users/${username}/repos`);
    const repos = await response.json();
    
    const repoContainer = document.getElementById('githubRepos');
    repoContainer.innerHTML = repos.map(repo => `
        <div class="api-card repo-card">
            <h4>${repo.name}</h4>
            <p>${repo.description || 'No description'}</p>
            <span>⭐ ${repo.stargazers_count}</span>
            <a href="${repo.html_url}">View</a>
        </div>
    `).join('');
}
```

#### My Modifications
1. **Added Sort and Limit Parameters**:
   ```javascript
   // AI version - gets all repos
   const response = await fetch(`https://api.github.com/users/${username}/repos`);
   
   // My version - gets 6 most recent
   const response = await fetch(
       `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`
   );
   ```

2. **Enhanced Error Handling**:
   ```javascript
   // Added detailed error messages
   if (!response.ok) {
       throw new Error(`GitHub API returned ${response.status}`);
   }
   
   // Added loading state management
   AppState.setState('isLoading', true);
   repoContainer.innerHTML = '<div class="loading-spinner">...</div>';
   ```

3. **Improved Card Design with More Data**:
   ```javascript
   repoContainer.innerHTML = repos.map(repo => `
       <div class="api-card repo-card">
           <div class="repo-header">
               <h4>${repo.name}</h4>
               <span class="repo-visibility">
                   ${repo.private ? '🔒 Private' : '📖 Public'}
               </span>
           </div>
           <p class="repo-description">${repo.description || 'No description provided'}</p>
           <div class="repo-stats">
               <span>⭐ ${repo.stargazers_count}</span>
               <span>🍴 ${repo.forks_count}</span>
               ${repo.language ? `<span class="repo-language">${repo.language}</span>` : ''}
           </div>
           <div class="repo-footer">
               <small>Updated: ${new Date(repo.updated_at).toLocaleDateString()}</small>
               <a href="${repo.html_url}" target="_blank" class="btn small">View →</a>
           </div>
       </div>
   `).join('');
   ```

4. **Added Error Recovery**:
   ```javascript
   catch (error) {
       console.error('GitHub API Error:', error);
       repoContainer.innerHTML = `
           <div class="error-message">
               <p>⚠️ Unable to load GitHub repositories</p>
               <small>${error.message}</small>
               <button class="btn small" onclick="fetchGitHubRepos()">Retry</button>
           </div>
       `;
   } finally {
       AppState.setState('isLoading', false);
   }
   ```

5. **Created Responsive Grid CSS**:
   ```css
   .repos-grid {
       display: grid;
       grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
       gap: 16px;
   }
   ```

#### What I Learned
- Making HTTP GET requests in JavaScript
- Try/catch blocks for robust API calls
- Dynamic HTML generation with embedded expressions
- Converting ISO dates to readable format

**Understanding Check**: I can integrate any REST API using the same pattern. I understand HTTP requests, JSON parsing, and error handling.

---

### Use Case 2: Weather API Integration

**My Role**: Selected API, chose location, designed widget

#### What I Did First
1. **Researched free weather APIs** 
2. **Got exact coordinates** for Dhahran, KFUPM: 26.3089°N, 50.1444°E using Google Maps
3. **Analyzed JSON response** to understand weather codes
4. **Designed compact weather card** with icon and stats

#### Prompt to AI
```
Integrate weather API for Dhahran (KFUPM location).I've tested the API and it works.

Requirements:
- Show current temperature in Celsius
- Display humidity percentage
- Include weather condition with emoji
- Map weather codes to descriptions and emojis
- Handle loading and error states

Here's my HTML container:
<div id="weatherWidget" class="api-container"></div>
```

#### AI Output
The AI provided basic fetch function and simple weather code mapping:
```javascript
async function fetchWeather() {
    const response = await fetch('https://api.open-meteo.com/v1/forecast?...');
    const data = await response.json();
    
    weatherContainer.innerHTML = `
        <div class="weather-card">
            <h4>Weather</h4>
            <p>${data.current.temperature_2m}°C</p>
        </div>
    `;
}

function getWeatherEmoji(code) {
    if (code === 0) return '☀️';
    return '🌡️';
}
```

#### My Modifications
1. **Changed Location Label** to be specific:
   ```javascript
   <h4>Dhahran (KFUPM) Weather</h4>  // Instead of generic "Weather"
   ```

2. **Added Temperature Rounding**:
   ```javascript
   // AI version - shows decimals
   ${data.current.temperature_2m}°C
   
   // My version - clean integer
   ${Math.round(data.current.temperature_2m)}°C
   ```

3. **Created Comprehensive Weather Code Mappings**

4. **Enhanced Card Layout**

5. **Added Proper Error Handling**


#### What I Learned
- Understanding query string parameters (latitude, longitude, current)
- Alternative to if/else for mapping codes
- Finding accurate coordinates for locations

**Understanding Check**: I understand how to work with coordinate-based APIs and map numerical codes to meaningful UI elements.

---

### Use Case 3: Inspirational Quotes API with Fallback Logic
 
**My Role**: Selected API and designed fallback logic

#### What I Did First
1. **Researched free quote APIs**
2. **Identified problem**: APIs sometimes fail or get blocked 
3. **Designed simple card** with quote icon and refresh button

#### Prompt to AI
```
I need to implement a quote widget with multiple fallback levels.
I've tested two APIs and they have different response formats.

Requirements:
- Handle different response formats 
- Include refresh button to get new quote

```

#### AI Output
Basic try/catch with alternative API:
```javascript
async function fetchQuote() {
    try {
        let response = await fetch('https://api.quotable.io/random');
        if (!response.ok) {
            response = await fetch('https://zenquotes.io/api/random');
        }
        const data = await response.json();
        // Display quote
    } catch (error) {
        // Show error
    }
}
```

#### My Modifications
1. **Implemented Format Detection**:
   ```javascript
   // Handle different API response formats
   let quote, author;
   if (Array.isArray(data)) {
       // ZenQuotes format (array)
       quote = data[0].q;
       author = data[0].a;
   } else {
       // Quotable format (object)
       quote = data.content;
       author = data.author;
   }
   ```

2. **Added Header Button with Refresh Icon**:
   ```html
   <div class="api-section-header">
       <h3>💭 Daily Inspiration</h3>
       <button class="btn small ghost refresh-btn" onclick="fetchQuote()">
           🔄 New Quote
       </button>
   </div>
   ```

#### What I Learned
- **Response Format Handling**: Detecting and adapting to different JSON structures

**Understanding Check**: I understand multi-tier fallback systems and can handle different API response formats. 

---

### Use Case 4: Advanced Project Filtering & Sorting

**My Role**: Designed UX flow, defined filter/sort logic

#### What I Designed
```
User Flow:
1. User clicks filter (All/Design/Development)
2. Projects filter by category
3. User selects sort option (Default/Name A-Z/Name Z-A/Category)
```

#### Prompt to AI
```
I need to implement combined filtering AND sorting for projects:
- Filter by category (data-category attribute)
- Sort by: Default, Name A-Z, Name Z-A, Category
- Update DOM to show only matching projects in sorted order
```

#### AI Output
The AI provided basic filter and sort functions separately.

#### My Heavy Modifications
I completely rewrote the logic to combine filtering and sorting:

```javascript
function applyFilterAndSort() {
    const projects = Array.from(document.querySelectorAll('.grid.projects .card'));
    const filter = AppState.selectedFilter;
    const sortValue = document.getElementById('sortSelect')?.value;
    
    // MY LOGIC: Filter first
    let visibleProjects = projects.filter(project => {
        if (filter === 'all') return true;
        return project.getAttribute('data-category') === filter;
    });
    
    // MY LOGIC: Then sort the filtered results
    if (sortValue !== 'default') {
        visibleProjects.sort((a, b) => {
            switch(sortValue) {
                case 'name-asc':
                    return a.getAttribute('data-name').localeCompare(b.getAttribute('data-name'));
                case 'name-desc':
                    return b.getAttribute('data-name').localeCompare(a.getAttribute('data-name'));
                case 'category':
                    const catCompare = a.getAttribute('data-category').localeCompare(b.getAttribute('data-category'));
                    if (catCompare !== 0) return catCompare;
                    return parseInt(a.getAttribute('data-order')) - parseInt(b.getAttribute('data-order'));
                default:
                    return 0;
            }
        });
    }
    
    // MY LOGIC: Update DOM efficiently
    projects.forEach(project => project.style.display = 'none');
    visibleProjects.forEach(project => {
        projectsGrid.appendChild(project); // Reorder in DOM
        project.style.display = 'grid';
    });
}
```

#### What I Learned
- Filtering arrays with conditions

**Understanding Check**: This is mostly my own logic; I fully understand it

---
 
### Use Case 5: Performance Optimization
 
**My Role**: Identified requested specific optimizations

#### What I Identified
1. All images loading immediately (slow initial load)
2. Scroll animations checking constantly 

#### Prompt to AI
```
Help me optimize performance:
1. Implement lazy loading for images
2. Debounce form auto-save 
```

#### AI Output
Code examples for each optimization.

#### My Implementation
1. **Lazy Loading** (I added to HTML):
   ```html
   <img src="..." loading="lazy" />
   ```

2. **Debouncing** (I understood and implemented):
   ```javascript
   let saveTimeout;
   form.addEventListener('input', function(e) {
       clearTimeout(saveTimeout);
       saveTimeout = setTimeout(saveFormData, 500);
   });
   ```

#### What I Learned
- Browser-native image optimization
- Rate limiting function calls
- Limiting browser paint areas

**Understanding Check**: I can identify and fix performance issues


---


## 3. Benefits of Using AI

### Development Speed
### Code Quality
- **Best practices**: Learned modern patterns 
- **Error handling**: Comprehensive try/catch patterns
- **Performance**: Optimization techniques I hadn't considered

### Learning Enhancement
- **Immediate feedback**: Could ask "why" for any code suggestion
- **Multiple approaches**: Saw different ways to solve problems
- **Documentation**: AI explanations helped understand concepts
- **Confidence**: Understanding code before implementing it


---


## 4. Challenges Encountered

### Challenge 1: Generic Solutions
**Problem**: AI provided generic code that didn't match my design  
**Solution**: Provided detailed requirements and modified outputs  
**Learning**: Specific prompts get better results

### Challenge 2: Outdated Information
**Problem**: AI suggested deprecated Unsplash API  
**Solution**: Verified APIs independently before implementing  
**Learning**: Always verify external dependencies

### Challenge 3: Missing Context
**Problem**: AI didn't know about existing code structure  
**Solution**: Provided code context in prompts  
**Learning**: Context is crucial for good AI assistance

### Challenge 4: Debugging AI Code
**Problem**: Some AI code had subtle bugs  
**Solution**: Tested thoroughly and used DevTools  
**Learning**: Always test AI-generated code


---


## 5. Learning Outcomes

### Technical Skills Gained

#### JavaScript
- **DOM Manipulation**: Efficient element selection and modification
- **Event Handling**
- **Error Handling**: Try/catch, error recovery patterns

#### CSS
- **Custom Properties**: Theme variables and dynamic styling
- **Grid & Flexbox**: Modern layout systems

#### APIs & Integration
- **REST APIs**: Making HTTP requests, handling responses
- **CORS**: Understanding cross-origin restrictions

#### Performance


---


## 6. Conclusion

### Overall Assessment

Using AI in this project was **highly beneficial for learning**, but required **discipline and critical thinking**. The key was treating AI as a **teaching assistant** rather than a solution provider
