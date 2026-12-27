// IMPORTS
import { getImagesByQuery } from './js/pixabay-api.js'
import { createGallery, clearGallery, showLoader, hideLoader } from './js/render-functions.js'
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
// 
const form = document.querySelector('form');
form.addEventListener('submit', formHandleSub);

function formHandleSub(event) {
    event.preventDefault();
    const formData = new FormData(form);
    const value = formData.get('search-text').trim();
    if (value === '') return;
    clearGallery();
    showLoader();
    getImagesByQuery(value)
        .then(response => {
            if (
                response.hits.length === 0) {
                iziToast.error({
                    title: 'Error',
                    message: 'Sorry, there are no images matching your search query. Please try again!',
                    position: 'topRight',
                    timeout: 3000,
                });
                return;
            }

            createGallery(response.hits);

        }
        ).catch(() => {
            iziToast.error({
                title: 'Error',
                message: 'Something went wrong. Please try again later!',
                position: 'topRight',
                timeout: 3000,
            })

        }).finally(() => {
            hideLoader()

        })
}

