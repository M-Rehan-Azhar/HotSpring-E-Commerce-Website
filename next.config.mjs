/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
    {
        "source": "/index.html",
        "destination": "/",
        "permanent": false
    },
    {
        "source": "/category.html",
        "destination": "/category",
        "permanent": false
    },
    {
        "source": "/about.html",
        "destination": "/about",
        "permanent": false
    },
    {
        "source": "/contact.html",
        "destination": "/contact",
        "permanent": false
    },
    {
        "source": "/login_page.html",
        "destination": "/login",
        "permanent": false
    },
    {
        "source": "/register_page.html",
        "destination": "/register",
        "permanent": false
    },
    {
        "source": "/forget_password.html",
        "destination": "/forgot-password",
        "permanent": false
    },
    {
        "source": "/my-account.html",
        "destination": "/my-account",
        "permanent": false
    },
    {
        "source": "/EditAccount.html",
        "destination": "/edit-account",
        "permanent": false
    },
    {
        "source": "/edit_account.html",
        "destination": "/edit-account",
        "permanent": false
    },
    {
        "source": "/edit-billing-address.html",
        "destination": "/edit-billing-address",
        "permanent": false
    },
    {
        "source": "/edit-shipping-address.html",
        "destination": "/edit-shipping-address",
        "permanent": false
    },
    {
        "source": "/ShoppingCart.html",
        "destination": "/shopping-cart",
        "permanent": false
    },
    {
        "source": "/shopping_cart.html",
        "destination": "/shopping-cart",
        "permanent": false
    },
    {
        "source": "/PaymentForm.html",
        "destination": "/payment",
        "permanent": false
    },
    {
        "source": "/OrderSummary.html",
        "destination": "/order-summary",
        "permanent": false
    },
    {
        "source": "/OrderDetails.html",
        "destination": "/order-details",
        "permanent": false
    },
    {
        "source": "/TermsConditions.html",
        "destination": "/terms-conditions",
        "permanent": false
    },
    {
        "source": "/product_detail.html",
        "destination": "/product-detail",
        "permanent": false
    }
];
  },
};

export default nextConfig;
