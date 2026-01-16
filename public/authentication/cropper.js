const cropModal = document.getElementById("crop-modal");
const fileInput = document.getElementById("avatar-file");
const image = document.getElementById("image");

const continueButton = document.getElementById("continue-btn");
const cancelButton = document.getElementById("cancel-btn");
const previewAvatar = document.getElementById("profile");
let cropper = "";
let fileName = "";

fileInput.onchange = () => {
  //The FileReader object helps to read contents of file stored on the computer
  let reader = new FileReader();
  cropModal.showModal();
  //readAsDataURL reads the content of input file
  reader.readAsDataURL(fileInput.files[0]);

  reader.onload = () => {
    image.setAttribute("src", reader.result);
    if (cropper) {
      cropper.destroy();
    }
    //Initialize cropper
    cropper = new Cropper(image, {
      minCropBoxWidth: 40,
      minCropBoxHeight: 40,
    });

    cropper.setAspectRatio(1 / 1);
  };
  fileName = fileInput.files[0].name.split(".")[0];
};

continueButton.addEventListener("click", (e) => {
  e.preventDefault();

  let imgSrc = cropper.getCroppedCanvas({}).toDataURL();
  //Set Avatar preview
  previewAvatar.src = imgSrc;
  console.log(cropper);
  cropModal.close();
});

cancelButton.addEventListener("click", (e) => {
  e.preventDefault();
  fileInput.value = "";
  cropModal.close();
});

window.onload = () => {
  // cropModal.close();
  // NOTHING FOR NOW
};
