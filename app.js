function fetchApi(){

let config = {
  method: 'get',                                  //<= tells that i only want to get data 
  maxBodyLength: Infinity,                        //<= tells the allowed size of the data recieved from api 
  url: 'https://api.escuelajs.co/api/v1/products',//<= the url where to send call 
  headers: { }                                    //<= additional info , by default nothing
};

axios.request(config)
.then((response) => {
  console.log(response.data);
for(let i=0;i<response.data.length-1;i++){
      let row = document.querySelector(".row");
  row.innerHTML += `
   <div class="col col-xl-4 col-lg-4 col-md-6 col-sm-6 col-12 mb-5">
          <div class="card">
            <img src="${response.data[i].images[0]}" class="card-img-top" alt="..." />
            <div class="card-body">
              <h5 class="card-title">${response.data[i].title}</h5>
              <p class="card-text">
               ${response.data[i].description}
              </p>
              <a href="#" class="btn btn-primary">Price: $${response.data[i].price}</a>
             <p class="d-inline-flex">
  <a class="btn btn-primary mt-2" data-bs-toggle="collapse" href="#collapseExample${i}" role="button" aria-expanded="false" aria-controls="collapseExample${i}">
   See full text
  </a>

</p>
<div class="collapse" id="collapseExample${i}">
  <div class="card card-body">
   ${response.data[i].description}
  </div>
</div>

            </div>
          </div>
        </div>
  `
}

})
.catch((error) => {
  console.log(error);
});
}


fetchApi();