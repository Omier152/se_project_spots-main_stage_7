import {
  enableValidation,
  settings,
  disableButton,
  resetValidation,
} from "../scripts/validation.js";
import "./index.css";
import { setButtonText } from "../utils/helpers.js";
import Api from "../utils/Api.js";

const initialCards = [
  {
    name: "Val Thorens",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/1-photo-by-moritz-feldmann-from-pexels.jpg",
  },
  {
    name: "Restaurant terrace",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/2-photo-by-ceiline-from-pexels.jpg",
  },
  {
    name: "An outdoor cafe",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/3-photo-by-tubanur-dogan-from-pexels.jpg",
  },
  {
    name: "A very long bridge, over the forest and through the trees",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/4-photo-by-maurice-laschet-from-pexels.jpg",
  },
  {
    name: "Tunnel with morning light",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/5-photo-by-van-anh-nguyen-from-pexels.jpg",
  },
  {
    name: "Mountain house",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/6-photo-by-moritz-feldmann-from-pexels.jpg",
  },
  {
    name: "Golden gate bridge",
    link: " https://practicum-content.s3.us-west-1.amazonaws.com/software-engineer/spots/7-photo-by-griffin-wooldridge-from-pexels.jpg",
  },
];

const api = new Api({
  baseUrl: "https://around-api.en.tripleten-services.com/v1",
  headers: {
    authorization: "5780998f-4b45-4e99-a231-5d29d4ea037b",
    "Content-Type": "application/json",
  },
});

api
  .getAppInfo()
  .then(([cardsArray, userObject]) => {
   currentUserId = userObject._id;
    profileNameElement.textContent = userObject.name;
    profileDescriptionElement.textContent = userObject.about;
    profileAvatarElement.src = userObject.avatar;
    cardsArray.forEach(function (item) {
      const cardElement = getCardElement(item, currentUserId);
      cardList.append(cardElement);
    });
  })
  .catch((err) => {
    console.error(`Error: ${err}`);
  });

const editProfileBtn = document.querySelector(".profile__edit-btn");
const editProfileModal = document.querySelector("#edit-profile-modal");
const editProfileCloseBtn = editProfileModal.querySelector(".modal__close-btn");

const newPostBtn = document.querySelector(".profile__new-post-btn");
const newPostModal = document.querySelector("#new-post-modal");
const newPostCloseBtn = newPostModal.querySelector(".modal__close-btn");

const profileFormElement = editProfileModal.querySelector(".modal__form");
const nameInput = editProfileModal.querySelector("#profile-name-input");
const descriptionInput = editProfileModal.querySelector(
  "#profile__description-input",
);

const profileNameElement = document.querySelector(".profile__name");
const profileDescriptionElement = document.querySelector(
  ".profile__description",
);

const cardSubmitBtn = newPostModal.querySelector(".modal__submit-btn");

const newPostFormElement = document.forms["modal__form"];

const newPostImageInput = newPostModal.querySelector("#card__image-input");
const newPostCaptionInput = newPostModal.querySelector("#card__caption-input");

const avatarModal = document.querySelector("#avatar-modal");
const avatarForm = avatarModal.querySelector(".modal__form");
const avatarInput = avatarModal.querySelector("#profile-avatar-input");

const profileAvatarElement = document.querySelector(".profile__avatar");
const profileAvatarBtn = document.querySelector(".profile__avatar-btn");
const profileAvatarCloseBtn = avatarModal.querySelector(".modal__close-btn");

let selectedCard;
let selectedCardId;
 let currentUserId;

const deleteModal = document.querySelector("#delete-modal");
const deleteForm = deleteModal.querySelector(".modal__form");

const modals = document.querySelectorAll(".modal");
modals.forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal(modal);
    }
  });
});

function handleEscape(evt) {
  if (evt.key === "Escape") {
    const openedModal = document.querySelector(".modal_is-opened");
    closeModal(openedModal);
  }
}

function handleDeleteCard(cardElement, cardId) {
  selectedCard = cardElement;
  selectedCardId = cardId;
  openModal(deleteModal);
}

function handleCreateSubmit(evt) {
  evt.preventDefault();
  const submitBtn = evt.submitter;
  setButtonText(submitBtn, true, "Saving...", "Save");
  api
    .createInfo({
      name: newPostCaptionInput.value,
      link: newPostImageInput.value,
    })
    .then((cardData) => {
      const cardElement = getCardElement(cardData, currentUserId);
      cardList.prepend(cardElement);
      closeModal(newPostModal);
      evt.target.reset();
      submitBtn.disabled = true;
    })
    .catch((err) => {
      console.error(`Error: ${err}`);
    })
    .finally (( ) => {
      setButtonText(submitBtn, false, "Save", "Save");
    });
}

function handleDeleteSubmit(evt) {
  evt.preventDefault();
  const deleteBtn = evt.submitter;
  setButtonText(deleteBtn, true, "Deleting...", "Delete");
  api
    .deleteInfo(selectedCardId)
    .then((cardData) => {
      selectedCard.remove();
      closeModal(deleteModal);
    })
    .catch((err) => {
      console.error(`Error: ${err}`);
    })
    .finally(() => setButtonText(deleteBtn, false, "Deleting...", "Delete"));
}

function handleLike(evt, cardId) {
  const isLiked = evt.target.classList.contains("card__like-btn_active");
  if (isLiked) {
    api
      .removeLike(cardId)
      .then((data) => {
        evt.target.classList.toggle("card__like-btn_active", data.isLiked);
      })
      .catch((err) => {
        console.error(`Error: ${err}`);
      });
  } else {
    api
      .addLike(cardId)
      .then((data) => {
        evt.target.classList.toggle("card__like-btn_active", data.isLiked);
      })
      .catch((err) => {
        console.error(`Error: ${err}`);
      });
  }
}

function renderLoading(
  isLoading,
  buttonElement,
  loadingText = "Saving...",
  defaultText = "Save",
) {
  if (isLoading) {
    buttonElement.textContent = loadingText;
  } else {
    buttonElement.textContent = defaultText;
  }
}

function openModal(modal) {
  modal.classList.add("modal_is-opened");
  document.addEventListener("keydown", handleEscape);
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("modal_is-opened");
  document.removeEventListener("keydown", handleEscape);
}

const cardTemplate = document
  .querySelector("#card-template")
  .content.querySelector(".card");
const cardList = document.querySelector(".cards__list");

const previewModal = document.querySelector("#preview-modal");
const previewCloseModalBtn = previewModal.querySelector(".modal__close-btn");
const previewCaption = previewModal.querySelector(".modal__caption");
const previewImage = previewModal.querySelector(".modal__image");

function getCardElement(data, userId) {
  const cardElement = cardTemplate.cloneNode(true);
  const cardTitle = cardElement.querySelector(".card__title");
  const cardImage = cardElement.querySelector(".card__image");
  cardImage.src = data.link;
  cardImage.alt = data.name;
  cardTitle.textContent = data.name;
  const cardDeleteBtn = cardElement.querySelector(".card__delete-btn");
  cardDeleteBtn.addEventListener("click", (evt) => {
    handleDeleteCard(cardElement, data._id);
  });
  const isOwnCard = userId === data.owner;
  if (!isOwnCard) {
    cardDeleteBtn.remove();
  }
  const isLiked = data.isLiked;
  const cardLikeBtn = cardElement.querySelector(".card__like-btn");
  cardLikeBtn.addEventListener("click", (evt) => {
    handleLike(evt, data._id);
  });
  cardLikeBtn.classList.toggle("card__like-btn_active", isLiked);

  cardImage.addEventListener("click", () => {
    previewImage.src = data.link;
    previewImage.alt = data.name;
    previewCaption.textContent = data.name;
    openModal(previewModal);
  });

  return cardElement;
}

editProfileBtn.addEventListener("click", function () {
  openModal(editProfileModal);
  nameInput.value = profileNameElement.textContent;
  descriptionInput.value = profileDescriptionElement.textContent;
  resetValidation(editProfileModal.querySelector(".modal__form"));
});

profileAvatarBtn.addEventListener("click", function () {
  openModal(avatarModal);
  resetValidation(avatarModal.querySelector(".modal__form"));
});

function handleAvatarSubmit(evt) {
  evt.preventDefault();
    const submitBtn = evt.submitter;
  setButtonText(submitBtn, true, "Saving...", "Save");
  api
    .editAvatarInfo(avatarInput.value)
    .then((data) => {
      profileAvatarElement.src = data.avatar;
      closeModal(avatarModal);
    })
    .catch((err) => {
      console.error(`Error: ${err}`);
    })
    .finally (() => {
      setButtonText(submitBtn, false, "Save", "Save");
    });
}

newPostBtn.addEventListener("click", function () {
  openModal(newPostModal);
});

const closeButtons = document.querySelectorAll(
  ".modal__close-btn ,.modal__cancel-btn");
  
closeButtons.forEach((button) => {
  const popup = button.closest(".modal");
  button.addEventListener("click", () => closeModal(popup));
});

function handleProfileFormElementSubmit(evt) {
  evt.preventDefault();
  const submitBtn = evt.submitter;
  setButtonText(submitBtn, true, "Saving...", "Save");
  api
    .editUserInfo({ name: nameInput.value, about: descriptionInput.value })
    .then((data) => {
      profileNameElement.textContent = data.name;
      profileDescriptionElement.textContent = data.about;
      closeModal(editProfileModal);
    })
    .catch(console.error)
    .finally(() => {
      setButtonText(submitBtn, false, "Save", "Save");
    });
}

resetValidation(newPostModal.querySelector(".modal__form"));
enableValidation(settings);

newPostFormElement.addEventListener("submit", function (evt) {
  handleCreateSubmit(evt);
});
deleteForm.addEventListener("submit", handleDeleteSubmit);
profileFormElement.addEventListener("submit", handleProfileFormElementSubmit);
avatarForm.addEventListener("submit", handleAvatarSubmit);
