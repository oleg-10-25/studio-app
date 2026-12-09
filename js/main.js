const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const fastOrderDialog = document.getElementById('fastOrderDialog');
const fastOrderForm = document.getElementById('fastOrderForm');
const btnToTop = document.getElementById('btnToTop');

if (openModalBtn && fastOrderDialog) {
    openModalBtn.addEventListener('click', () => {
        fastOrderDialog.showModal();
    });
}

if (closeModalBtn && fastOrderDialog) {
    closeModalBtn.addEventListener('click', () => {
        fastOrderDialog.close();
    });
}

if (fastOrderForm && fastOrderDialog) {
    fastOrderForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!fastOrderForm.checkValidity()) {
            fastOrderForm.reportValidity();
            return;
        }
        fastOrderForm.reset();
        fastOrderDialog.close();
    });
}

if (btnToTop) {
    btnToTop.addEventListener('click', (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
