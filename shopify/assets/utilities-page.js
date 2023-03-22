const updateTabContent = (trigger, target) => {
  window.scroll({
    top: 0, 
    left: 0, 
    behavior: 'smooth'
  })        

  setTimeout(() => {
    trigger.closest('.section-utilities').querySelectorAll('.utilities__item').forEach(el => el.classList.remove('utilities__item--active'))        
    trigger.closest('.section-utilities').querySelector(`#${target}`).classList.add('utilities__item--active')        
  }, 500)  
}

(() => {
  const trigger = document.querySelectorAll('.utilities__sidebar .tab-trigger')
  trigger.forEach(el => {
    el.addEventListener('click', () => {        
      trigger.forEach(tab => tab.classList.remove('tab--active'))
      el.classList.add('tab--active')
      if(document.getElementById(el.dataset.trigger)) {
        updateTabContent(el, el.dataset.trigger)
      }        
    })
  })    
})()

document.getElementById('UtilitiesSidebarSelect').addEventListener('change', (el) => {  
  if(document.getElementById(el.target.value)) {
    updateTabContent(el.target, el.target.value)
  }    
})