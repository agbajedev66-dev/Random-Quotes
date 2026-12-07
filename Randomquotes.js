const quoteAPI =   "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/3-javascript/challenges/group_1/data/random-quotes.json"
;
// console.log(quoteAPI)
const author = document.querySelector(".author-card")
const quoteCard = document.querySelector(".quote")
const tagOne = document.querySelector(".info-i")
const tagTwo = document.querySelector(".info-ii")

let currentQuote = "";
let currentIndex  = "";


async function fetchRandomQuote() {

  const respond = await fetch(quoteAPI)
    console.log(respond)
   try {
     
    if (!respond.ok) {
    throw new Error(`No quote ${respond.status}`)
   }
   const data = await respond.json()
   currentQuote = data;
   console.log(currentQuote)
 
randomizeQuote()
   
// currentQuote.map((quote) => {
//    console.log(quote)


   
// });

// let (i = currentQuote.length;i > 0; i--) {
//    console.log(i)
//    randomizeQuote()
// }


   } catch (error) {
      quoteCard.textContent = "Please try again later."
    console.log(error)
    
   }
}

fetchRandomQuote()





function randomizeQuote() {
    
const randomIndex = Math.floor(Math.random() * currentQuote.length)
   console.log(randomIndex)
   currentIndex = randomIndex;
const chooseQuote = currentQuote[currentIndex]
console.log(chooseQuote)
    author.textContent = chooseQuote.author
   quoteCard.textContent = chooseQuote.quote

   const tagsElement = [tagOne, tagTwo]
   tagsElement.forEach((tag, index) => {
       tag.textContent = chooseQuote.tags?.[index] || ""
   })
}

async function ShareQuote() {
   const chosen = currentQuote[currentIndex];
if(!chosen) return;

const url = new URL(window.location.href);
  url.searchParams.set("q", currentIndex);

  const shareData = {
    title: "Random Quote",
    text: `"${chosen.quote}" — ${chosen.author}`,
    url: url.toString(),
  };



try {
   if(!navigator.share){
      await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`)
   console.log("Quote is copied.....")
   return
   }


   await navigator.share(shareData)


} catch (error) {
   if(error.name === "AbortError") return;
   console.log(error.name)
}
 


}
