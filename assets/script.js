let cart = [];
let editingProductId = null;

// Open modal for adding product
$('#addProductBtn').click(function() {
    $('#formProduct')[0].reset();
    $('#productId').val('');
    editingProductId = null;
    $('#cancelEdit').hide();
    $('#productModal').css('display', 'flex');
});

// Fetch products
function loadProducts() {
    $.ajax({
        url: 'controllers/product_controller.php',
        method: 'GET',
        dataType: 'json',
        success: function(data) {
            let tbody = $('#productTable tbody');
            tbody.empty();
            data.forEach(product => {
                tbody.append(`
                    <tr>
                        <td>${product.name}</td>
                        <td>${product.price}</td>
                        <td>${product.stock}</td>
                        <td>
                            <button onclick="addToCart(${product.id}, '${product.name}', ${product.price})">Agregar</button>
                            <button onclick="editProduct(${product.id}, '${product.name}', ${product.price}, ${product.stock})">Editar</button>
                            <button onclick="deleteProduct(${product.id})">Eliminar</button>
                        </td>
                    </tr>
                `);
            });
        }
    });
}
loadProducts();

// Add to cart
function addToCart(id, name, price) {
    let item = cart.find(i => i.id === id);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    updateCart();
}

// Remove from cart
function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCart();
}

// Update cart
function updateCart() {
    let tbody = $('#cartTable tbody');
    tbody.empty();
    let total = 0;
    cart.forEach(item => {
        let subtotal = item.price * item.quantity;
        total += subtotal;
        tbody.append(`
            <tr>
                <td>${item.name}</td>
                <td>${item.quantity}</td>
                <td>${item.price}</td>
                <td>${subtotal.toFixed(2)}</td>
                <td><button onclick="removeFromCart(${item.id})">Eliminar</button></td>
            </tr>
        `);
    });
    $('#total').text(total.toFixed(2));
}

// Checkout
$('#checkout').click(function() {
    if (cart.length === 0) {
        alert('El carrito está vacío');
        return;
    }
    let items = cart.map(item => ({ product_id: item.id, quantity: item.quantity, price: item.price }));
    $.ajax({
        url: 'controllers/sale_controller.php',
        method: 'POST',
        data: JSON.stringify({ items }),
        contentType: 'application/json',
        success: function(response) {
            if (response.success) {
                alert(`Venta completada! Total: ${response.total}`);
                cart = [];
                updateCart();
                loadProducts();
            } else {
                alert(response.error);
            }
        }
    });
});

// Handle product form submission
$('#formProduct').submit(function(e) {
    e.preventDefault();
    let data = {
        id: $('#productId').val(),
        name: $('#productName').val(),
        price: parseFloat($('#productPrice').val()),
        stock: parseInt($('#productStock').val())
    };

    let url = editingProductId ? 'controllers/product_controller.php' : 'controllers/product_controller.php';
    let method = editingProductId ? 'PUT' : 'POST';

    $.ajax({
        url: url,
        method: method,
        data: JSON.stringify(data),
        contentType: 'application/json',
        success: function(response) {
            if (response.success) {
                alert(editingProductId ? 'Producto actualizado' : 'Producto creado');
                $('#formProduct')[0].reset();
                $('#productId').val('');
                editingProductId = null;
                $('#cancelEdit').hide();
                $('#productModal').css('display', 'none');
                loadProducts();
            } else {
                alert(response.error);
            }
        }
    });
});

// Edit product
function editProduct(id, name, price, stock) {
    editingProductId = id;
    $('#productId').val(id);
    $('#productName').val(name);
    $('#productPrice').val(price);
    $('#productStock').val(stock);
    $('#cancelEdit').show();
    $('#productModal').css('display', 'flex');
}

// Cancel edit
$('#cancelEdit').click(function() {
    $('#formProduct')[0].reset();
    $('#productId').val('');
    editingProductId = null;
    $('#cancelEdit').hide();
    $('#productModal').css('display', 'none');
});

// Close modal on clicking outside
$(window).click(function(e) {
    if (e.target.id === 'productModal') {
        $('#formProduct')[0].reset();
        $('#productId').val('');
        editingProductId = null;
        $('#cancelEdit').hide();
        $('#productModal').css('display', 'none');
    }
});

// Delete product
function deleteProduct(id) {
    if (confirm('¿Seguro que deseas eliminar este producto?')) {
        $.ajax({
            url: 'controllers/product_controller.php',
            method: 'DELETE',
            data: JSON.stringify({ id }),
            contentType: 'application/json',
            success: function(response) {
                if (response.success) {
                    alert('Producto eliminado');
                    loadProducts();
                } else {
                    alert(response.error);
                }
            }
        });
    }
}