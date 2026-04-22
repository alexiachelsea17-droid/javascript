const mahasiswa = {
    npm : "2428240011",
    nama : "Alexia Chelsea"
}
console.log(mahasiswa)
console.log(mahasiswa.npm)
console.log(mahasiswa.nama)

const hobi = ["Berenang", "Makan", "Tidur", 1, true]
console.log(hobi);

console.log(hobi[1]);
console.log(hobi[0]);

const data = [
    {
        "nama" : "Alexia Chelsea",
        "npm" : "2428240011",
        "list_nilai" : [
            "A",
            "B",
            "B+",
        ]
    },
    {
        "nama" : "Christian Witanto",
        "npm" : "2428240034",
        "list_nilai" : [
            "B+",
            "A-",
            "A",
        ]
    }
]

console.log(data[0].npm);
console.log(data[1].nama);
console.log(data[1].list_nilai);



//-------------------------------------------------------
//-------------------------------------------------------
//DOM

const heroElement = document.getElementById("hero-element")
const subHeroElement = document.getElementById("subhero-element")
const clickSaya = document.getElementById('click-saya')


console.log(heroElement);
console.log(subHeroElement);

heroElement.innerText = "hello"
subHeroElement.innerHTML="<i>CSS</i>"

clickSaya.addEventListener("click", () => {
    heroElement.innerText ="Belajar JavaScript"
})

//Localstorage

const formMahasiswa = document.getElementById("form-mahasiswa")

formMahasiswa.addEventListener("submit", (event) => {
    event.preventDefault()

    const form = new FormData (formMahasiswa)
    const data = Object.fromEntries(form)

    console.log(data);

    localStorage.setItem("mahasiswa_data", JSON.stringify(data))
})