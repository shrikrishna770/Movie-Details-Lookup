let searchBtn = document.getElementById("searchBtn")
let userinput = document.getElementById("movie-input")
let displayTitle = document.getElementById('title')
let displayYear = document.getElementById('year')
let displayType = document.getElementById('type')
let posterImg = document.getElementById('posterImg')
let displayRating = document.getElementById('rating')
let displaySummary = document.getElementById('summary')
let imgError = document.getElementById('imgError')
let errorMsg = document.getElementById('errorMsg')


searchBtn.addEventListener('click',function(){
  let name = userinput.value.trim()
  if(name == ""){
    errorMsg.innerText = "Please enter a movie or series name."
  }else{
    fetch(`https://www.omdbapi.com/?t=${name}&apikey=f9af5479`).then((response)=>{
      return response.json()
    }).then((data)=>{
      display(data)
    }).catch((err)=>{
      console.log(err)
      errorMsg.innerText = err.message
    })
  }

})


function display(movie){
  if(movie.Response == 'True'){
    displayTitle.innerHTML = `<strong>Title:</strong> : ${movie.Title}`
    displayYear.innerHTML = `<strong>Year:</strong> : ${movie.Year}`
    displayType.innerHTML = `<strong>Type:</strong> (movie/series) : ${movie.Type}`
    if(movie.Poster == "N/A"){
      imgError.innerText = "No poster available" 
    }else{
      posterImg.src = movie.Poster
    }
    displayRating.innerHTML = `<strong>IMDb rating:</strong> ${movie.imdbRating}`
    displaySummary.innerHTML = `<strong>Plot summary:</strong> ${movie.Plot}`
    errorMsg.innerText = ""


  }else{
    errorMsg.innerText = "Movie or series not found."
    displayTitle.innerText = ""
    displayYear.innerText = ""
    displayType.innerText = ""
    posterImg.src =""
    displayRating.innerText = ""
    displaySummary.innerText = ""
  }
}