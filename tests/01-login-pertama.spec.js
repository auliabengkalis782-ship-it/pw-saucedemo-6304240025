
import { test, expect, PASSWORD } from './fixtures.js';

test('login berhasil dengan standard_user', async ({ page, loginPage }) => {
  // Atur waktu maksimal pengujian menjadi 60 detik
  test.setTimeout(60000);

  // Arrange: buka halaman login
  await loginPage.goto();

  // Act: login menggunakan standard_user
  await loginPage.login('standard_user', PASSWORD);

  // Assert: pastikan berhasil masuk ke halaman produk
  await expect(page).toHaveURL(/inventory\.html/, {
    timeout: 45000,
  });
});

test('login gagal dengan password salah', async ({ loginPage }) => {
  // Arrange: buka halaman login
  await loginPage.goto();

  // Act: masukkan password yang salah
  await loginPage.login('standard_user', 'salah');

  // Assert: pastikan pesan kesalahan muncul
  await expect(loginPage.error).toContainText(
    'Username and password do not match',
    { timeout: 15000 }
  );
});
