const inputWord = document.getElementById("search-input");
const searchBtn = document.getElementById("search-button");
const display = document.getElementById("display-mng");

async function fetchUrbanDictionaryDefinition(query) {
  const url = `https://urban-dictionary7.p.rapidapi.com/v0/define?term=${query}`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "d23c766c3fmshba22788c24e5b31p17c2fbjsn507014b1578f",
      "x-rapidapi-host": "urban-dictionary7.p.rapidapi.com",
    },
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }
    const result = await response.json(); 
    return result;
  } catch (error) {
    console.error('Error fetching definition:', error);
    return null;
  }
}

searchBtn.addEventListener("click", async (e) => {
  e.preventDefault()
  const query = inputWord.value.trim(); 
  if (query !== "") {
    try {
      const result = await fetchUrbanDictionaryDefinition(query);
      displayMng(result); 
    } catch (error) {
      console.error("Fetching meaning", error);
    }
  }
});

function displayMng(result) {
  display.innerHTML = "";
  if (result !== null) {
    const box = document.createElement("div");
    box.classList.add("display");
    
    const desc = document.createElement("p");
    desc.textContent = result.list[0].definition; 
    box.appendChild(desc);
    
    display.appendChild(box);
  } else {

    display.textContent = "No definition found.";
  }
}
