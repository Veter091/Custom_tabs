document.addEventListener('DOMContentLoaded', function() { 
    const tab = document.querySelector('.tab')
    let currentTab = tab.querySelector('.tab-item.active')


    tab.addEventListener('click', (e) => {
        const tabItem = e.target.closest('.tab-item')

        if (!tabItem) return 

        if (tabItem === currentTab) return

        if (currentTab) {
            currentTab.classList.remove('active')
        }

        tabItem.classList.add('active')

        currentTab = tabItem

    })
})