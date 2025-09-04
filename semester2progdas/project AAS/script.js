async function ambilData() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        const displayhtml = document.getElementById("data-product");
        data.forEach(d =>{
            const Element = document.createElement("div");
            Element.innerHTML = `<img src="${d.image}" alt="${d.title}" width="200px" height="200px"/>
                                 <h1>${d.title}</h1>
                                 <h2>${d.price}</h2>
                                 <h3>${d.description}</h3>
                                 <hr/>
                                 `;
            displayhtml.appendChild(Element);                    
        })

    } catch (error) {
        console.error("Terjadi Kesalahan Saat Mengambil Data: ", error);
    }
}
ambilData();