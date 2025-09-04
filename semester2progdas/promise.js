let latihan = new Promise((resolve, reject) => {
    let sukses = true;

    if (sukses) {
        resolve("Berhasil");
    } else {
        reject("gagal");
    }
})

latihan
    .then((result) => console.log(result))
    .catch((error) => console.log(error));