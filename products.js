
let data = [


    {
        id: 1,
        img: "Images/card1.jpg",
        title : "Nike Air is not a shoe",
        txt : "Inspiring the world's athletes, Nike delivers innovative products, experiences and services."
    },

     {
        id: 2,
        img: "Images/card2.jpg",
        title : "Nike Air New Arrival",
        txt : "Inspiring the world's athletes, Nike delivers innovative products, experiences and services."
    },


     {
        id: 3,
        img: "Images/card3.jpg",
        title : "Nike Air1",
        txt : "Inspiring the world's athletes, Nike delivers innovative products, experiences and services."
    },

    
     {
        id: 4,
        img: "Images/card4.jpg",
        title : "Nike Air 2",
        txt : "Inspiring the world's athletes, Nike delivers innovative products, experiences and services."
    }


]




let cardData = document.getElementById("productsCard")




data.forEach(item => {

cardData.innerHTML += `

 <div class="col-lg-3 col-md-6 col-sm-12 
            d-flex justify-content-center align-item-center">
                <div class="card" style="width: 18rem;">
                    <img src="${item.img}" class="card-img-top" alt="...">
                    <div class="card-body">
                        <h5 class="card-title">${item.title}</h5>
                        <p class="card-text">${item.txt}</p>
                        <a href="#" class="btn btn-primary">Buy Now</a>
                    </div>
                </div>

            </div>




`


    
});



