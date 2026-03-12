const cardGrid = document.querySelector('.card-grid');
const themeBtn = document.getElementById('theme-btn');
const themeIcon = document.getElementById('theme-icon');
const root = document.documentElement;
const filterBtns = document.querySelectorAll('.filter-btn')


themeBtn.addEventListener('click', () => {
    
const currentTheme = root.getAttribute('data-theme')
const newTheme = currentTheme === 'light' ? 'dark' : 'light'

root.setAttribute('data-theme', newTheme)

if ( newTheme === 'dark') {
  themeIcon.src = 'assets/images/icon-sun.svg'
} else {
  themeIcon.src = 'assets/images/icon-moon.svg'

}
});




fetch('./data.json')
.then( response => response.json())
.then(extensions => {
  // destructure in loop
  extensions.forEach(({logo,name,description,isActive}) => {
      
  const cardHTML = `
    <div class="extension-card">
          <div class="card-header"> 
            <img src="${logo}" class="card-logo" alt="${name}">
               <div class="card-info"> 
                  <h2 class="card-title">${name}</h2>
                  <p class="card-text">${description}</p>
               </div>
          </div>
        <div class="card-footer"> 
            <button class="remove-btn">Remove</button>
            <label class="ext-toggle">
               <input type="checkbox" ${isActive ? 'checked' : ''}>
               <span class="slider"></span>
            </label>
          </div>
    </div>  
      `
        cardGrid.insertAdjacentHTML('beforeend', cardHTML);
        
  })
}) 


filterBtns.forEach(btn => {
  
  btn.addEventListener('click', ()=> {
    
    const cards = document.querySelectorAll('.extension-card')
    const filter = btn.dataset.filter
    
    
    cards.forEach(card => {
      const toggle = card.querySelector('input[type="checkbox"]')
      
      if(filter === 'all') {
        card.style.display = 'flex' 
      }
      if(filter === 'active') {
        card.style.display = toggle.checked ? 'flex' : 'none'
      }
      if(filter === 'inactive') {
        card.style.display = !toggle.checked ? 'flex' : 'none'
      }    
    })
  })
})