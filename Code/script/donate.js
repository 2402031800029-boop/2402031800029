document.addEventListener('DOMContentLoaded', () => {
    const donateForm = document.getElementById('donate-form');
    const feedback = document.getElementById('feedback');

    donateForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // 1. Get values from the form
        const id = document.getElementById('itemId').value;
        const name = document.getElementById('itemName').value;
        const price = parseFloat(document.getElementById('itemPrice').value);

        try {
            // 2. Fetch the current inventory
            const response = await fetch('data/inventory.json');
            if (!response.ok) throw new Error('Could not read inventory file.');
            
            let inventory = await response.json();

            // 3. Logic: Check if ID exists
            const existingItem = inventory.find(item => item.id === id);

            if (existingItem) {
                // If exists, increment stock
                existingItem.stock += 1;
                showFeedback(`Updated! Stock for ${id} is now ${existingItem.stock}.`, 'alert-success');
            } else {
                // If not, create new entry (starting with stock of 1)
                const newItem = {
                    id: id,
                    name: name,
                    price: price,
                    stock: 1
                };
                inventory.push(newItem);
                showFeedback(`New item ${id} added to inventory.`, 'alert-success');
            }

            // 4. Output the result to Console (since we can't write to disk)
            console.log('--- UPDATED INVENTORY JSON ---');
            console.log(JSON.stringify(inventory, null, 4));
            console.log('-------------------------------');
            
            donateForm.reset();

        } catch (error) {
            console.error('Error:', error);
            showFeedback('Error processing donation. Ensure you are running through a local server.', 'alert-danger');
        }
    });

    function showFeedback(message, type) {
        feedback.textContent = message;
        feedback.className = `mt-3 alert ${type}`;
        feedback.classList.remove('d-none');
    }
});