document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('inventory-container');

    // Fetch the data from the local JSON file
    fetch('data/inventory.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            // Clear the loading spinner
            container.innerHTML = '';

            // Loop through each item and create the card
            data.forEach(item => {
                const cardHtml = `
                    <div class="col">
                        <div class="card inventory-card h-100 shadow-sm">
                            <div class="card-body">
                                <h5 class="card-title text-truncate">${item.name}</h5>
                                <h6 class="card-subtitle mb-2 text-muted">ID: ${item.id}</h6>
                                <p class="price-tag mb-1">₹${item.price.toFixed(2)}</p>
                                <p class="card-text">
                                    <small class="text-${item.stock > 5 ? 'success' : 'danger'} fw-bold">
                                        ${item.stock > 0 ? `In Stock: ${item.stock}` : 'Out of Stock'}
                                    </small>
                                </p>
                            </div>
                            <div class="card-footer bg-transparent border-top-0 pb-3">
                                <button class="btn btn-warning btn-sm w-100 fw-bold shadow-sm" ${item.stock === 0 ? 'disabled' : ''}>
                                    Request Item
                                </button>
                            </div>
                        </div>
                    </div>
                `;
                container.innerHTML += cardHtml;
            });
        })
        .catch(error => {
            console.error('Error loading inventory:', error);
            container.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-danger">
                        Failed to load inventory data. Please ensure inventory.json is in the correct directory.
                    </div>
                </div>
            `;
        });
});