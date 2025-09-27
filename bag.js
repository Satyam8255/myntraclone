

let bagItemsobjects = [];

onload();


function onload(){
  loadBagItemsobject();
  displayBagItems();
}

function loadBagItemsobject(){
  console.log(bagItems)
  bagItemsobjects = bagItems.map(itemId => {
    for(let i=0; i< items.length; i++){
      if(itemId == items[i].id){
        return items[i];
      }
    }
  });
   
  console.log(bagItemsobjects);


}




function displayBagItems() {

  let containerElement = document.querySelector('.bag-items-container');

  let innerHTML = '';
  bagItemsobjects.forEach(bagItem => {
    innerHTML += generateItemHTML(bagItem);
  });

  containerElement.innerHTML = innerHTML;
 // containerElement.innerHTML =  ;
}



function generateItemHTML(item){
  return `
           <div class="bag-item-container">
            <div class="item-left-part">
              <img class="bag-item-img" src="../${item.image}">
            </div>
            <div class="item-right-part">
              <div class="company">${item.company}</div>
              <div class="item-name">${item.item_name}</div>
              <div class="price-container">
                <span class="current-price">Rs ${item.current_price}</span>
                <span class="original-price">Rs ${item.original_price}</span>
                <span class="discount-percentage">(${item.discount_percentage}% OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">${item.return_period} days</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">${item.delivery_date} Oct 2023</span>
              </div>
            </div>

            <div class="remove-from-cart">X</div>
          </div> `


}