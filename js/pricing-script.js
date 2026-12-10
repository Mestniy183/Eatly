const featureButons = document.querySelectorAll('.pricing__feature-btn');
featureButons.forEach(button => {
    button.addEventListener('click', function () {
       const pricingItem = this.closest('.pricing__item');
       const featuresList = pricingItem.querySelector('.pricing__features-list');
       const isOpen = pricingItem.classList.contains('open');
       if(isOpen) {
        pricingItem.classList.remove('open');
        featuresList.style.maxHeight = null;
       }else {
        pricingItem.classList.add('open');
        featuresList.style.maxHeight = featuresList.scrollHeight + 'px';
       }

    })
})