import { test, expect, PASSWORD } from './fixtures.js';

const users = ['standard_user', 'problem_user'];

for (const username of users) {
  test(`checkout dengan ${username}`, async ({
    page,
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    // problem_user memang diharapkan gagal karena bug pengurutan harga
    if (username === 'problem_user') {
      test.fail(true, 'problem_user memiliki bug pada pengurutan harga');
    }
    // Login menggunakan user yang sedang diuji
    await loginPage.goto();
    await loginPage.login(username, PASSWORD);

    // Urutkan produk dari harga termurah
    await inventoryPage.sortBy('lohi');

    // Periksa urutan harga
    const teks = await inventoryPage.itemPrices.allTextContents();
    const harga = teks.map((t) => parseFloat(t.replace('$', '')));
    const urut = [...harga].sort((a, b) => a - b);

    expect(harga).toEqual(urut);

    // Tambahkan produk dan mulai checkout
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();

    // Isi informasi checkout
    await checkoutPage.fillInformation({
      firstName: 'Budi',
      lastName: 'Santoso',
      postalCode: '28711',
    });

    // Pastikan sampai halaman Checkout: Overview
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
  });
}
