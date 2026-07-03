

// Fetch Cetegory data

function loadCategories(){
    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
    .then((res)=>res.json())
    .then((data)=>displayCategories(data.categories))


}   

function displayCategories(categories){
    
    const categorycontainer=document.getElementById("category");
  
    for(cat of categories){

        
        const categoryDiv=document.createElement('div');
        categoryDiv.innerHTML=`<button id=btn-${cat.category_id} onclick="loadcatVideos(${cat.category_id})" class="btn hover:bg-red-700 hover:text-white">${cat.category}</button>`;

        categorycontainer.append(categoryDiv)
    }

}

// Load Videos

function loadVideos(e =""){

    showLoading()

    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${e}`)
    .then((res)=>res.json())
    .then((data)=>{
        removeClass();
        document.getElementById("btn-all").classList.add("active"); 
        displayVideos(data.videos)
    })

   hideLoading()
}

// display videos

const displayVideos=(videos)=>{

    const videoContainer=document.getElementById("video-container");
    videoContainer.innerHTML=""

    if(videos.length==0){
        
    videoContainer.innerHTML=`
    
    <div class="flex col-span-full flex-col justify-center items-center gap-4 my-12">
        <img class="w-[140px]" src="assets/Icon.png" alt="">
        <h1 class="font-bold text-3xl text-center">Oops!! Sorry, There is no <br>content here</h1>
    </div>
    `

        return
    }

    videos.forEach(video=>{


        const videoCard=document.createElement('div');

        videoCard.innerHTML=`
        
            <div class="card bg-base-100 shadow-sm">
  <figure>
    <img class="w-full h-[200px] object-cover"
      src="${video.thumbnail}"
      alt="Thumbnail" />
  </figure>
   <div class="flex gap-2 py-5  px-2">

    <!-- avater -->
<div class="avatar">
  <div class="h-10 rounded-full">
    <img src="${video.authors[0].profile_picture}" />
  </div>
</div>

<div>

    <h1 class="text-lg font-bold">Building a Winning UX Strategy Using the Kano Model</h1>
    <div class="text-gray-600 flex gap-2  items-center"><p>${video.authors[0].profile_name}</p> ${video.authors[0].verified==true ? `<img class="w-4 h-4" src="assets/verify.png"/>`:`<span>Not Verified</span>`} </div>
    <p class="text-gray-600">${video.others.views} views</p>

</div>

  </div>
  <button onclick=videoDetails('${video.video_id}') class="btn btn-primary btn-block">View Details</button>
  </div>
    </div>
        
        
        
        
        `
        videoContainer.append(videoCard)

    })

}


// Load Category type Videos


const loadcatVideos=(id)=>{

    showLoading();

    const url=`https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
    
     fetch(url)
     .then((res)=>res.json())
     .then((data)=>{
        removeClass()
        const clickBtn=document.getElementById(`btn-${id}`);
        clickBtn.classList.add("active");
        displayVideos(data.category)
     })

     hideLoading()

}


// active button set function


function removeClass(){
    const activeBtn=document.getElementsByClassName("active");

   for (act of activeBtn){
    act.classList.remove("active")
   }
};


// function for load videos


function videoDetails(id){

    const url=`https://openapi.programming-hero.com/api/phero-tube/video/${id}`

    fetch(url)
    .then((res)=>res.json())
    .then((data)=>displayVideoDetails(data.video))
}


function displayVideoDetails(video){

    console.log(video)
    my_modal.showModal()

    const videoDtail=document.getElementById('video_details');


        videoDtail.innerHTML=`
        
            <div class="card bg-base-100 shadow-sm">
  <figure>
    <img class="w-full h-[200px] object-cover"
      src="${video.thumbnail}"
      alt="Thumbnail" />
  </figure>
   <div class="flex gap-2 py-5  px-2">

    <!-- avater -->
<div class="avatar">

  <button  class="btn btn-primary btn-block">Play Now</button>
  </div>
    </div>
        
        
        `
}


// search function 

document.getElementById("input_data").addEventListener("keyup",(event)=>{

const e= event.target.value;
loadVideos(e)



})



// loading function

function showLoading(){

    document.getElementById("loader").classList.remove("hidden");

    document.getElementById("video-container").classList.add("hidden")
   
}

function hideLoading(){

    
    setTimeout(() => {
        document.getElementById("loader").classList.add("hidden");

        document.getElementById("video-container").classList.remove("hidden")
        
    }, 1000);

   
}




loadCategories()
