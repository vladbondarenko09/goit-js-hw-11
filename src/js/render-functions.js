import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const lightbox = GLightbox({
  selector: '.gallery-link',
  loop: true,
});


const gallery = document.querySelector('.gallery');
const loader = document.querySelector(".loader");

export function createGallery(images) {
  gallery.innerHTML = images.map(({ webformatURL, largeImageURL, tags, likes, views, comments, downloads }) => {
    return `
  <li class="gallery-item">
    <a class="gallery-link" href="${largeImageURL}" data-description="${tags}">
      <img
        class="gallery-image"
        src="${webformatURL}"
        alt="${tags}"
      />
    </a> 
    <div class="gallery-info">
     <p><span>Likes</span><span>${likes}</span></p>
     <p><span>Views</span><span>${views}</span></p>
     <p><span>Comments</span><span>${comments}</span></p>
     <p><span>Downloads</span><span>${downloads}</span></p>
    </div>
  </li>
`
  }).join('');
  lightbox.reload()
}

export function clearGallery() {
  gallery.innerHTML = "";
}

export function showLoader() {
  loader.classList.add('is-visible');
};
export function hideLoader() {
  loader.classList.remove('is-visible');
}