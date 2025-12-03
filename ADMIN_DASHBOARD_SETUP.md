# Admin Dashboard Setup

Dashboard admin telah berhasil diintegrasikan ke dalam aplikasi WhatsApp. Berikut adalah informasi tentang setup dan penggunaan:

## File yang telah dicopy:

### HTML Pages (dari `dashboardadmin/docs/` ke `public/admin/`)
- `dashboard.html` - Dashboard utama
- `index.html` - Halaman index
- `blank-page.html` - Halaman kosong
- `bootstrap-components.html` - Komponen Bootstrap
- `form-components.html` - Komponen form
- `form-samples.html` - Contoh form
- `table-basic.html` - Tabel dasar
- `table-data-table.html` - Tabel data
- `ui-cards.html` - Kartu UI
- `widgets.html` - Widget
- `page-login.html` - Halaman login
- `page-lockscreen.html` - Halaman lockscreen
- `page-user.html` - Halaman user
- `page-invoice.html` - Halaman invoice
- `page-mailbox.html` - Halaman mailbox
- `page-error.html` - Halaman error
- `docs.html` - Dokumentasi

### Assets (CSS, JS, Images)
- `css/main.css` dan `css/main.min.css`
- `js/main.js`, `js/jquery-3.7.0.min.js`, `js/bootstrap.min.js`
- `js/plugins/chart.js`, `js/plugins/jquery.dataTables.min.js`
- `images/banner.jpg`

## Routes yang telah ditambahkan:

### Controller: `src/controllers/adminController.js`
- `showAdminDashboard()` - Menampilkan dashboard admin utama
- `showAdminPage()` - Menampilkan halaman admin lainnya

### Routes di `src/routes/web.js`:
- `GET /admin` - Dashboard admin utama
- `GET /admin/:page` - Halaman admin lainnya

## Cara Mengakses:

1. **Dashboard Admin Utama**: `http://localhost:3000/admin`
2. **Halaman Admin Lainnya**: `http://localhost:3000/admin/[nama-halaman]`

Contoh:
- `http://localhost:3000/admin/dashboard`
- `http://localhost:3000/admin/table-basic`
- `http://localhost:3000/admin/form-components`
- `http://localhost:3000/admin/ui-cards`

## Fitur Dashboard Admin:

- **Responsive Design** - Menggunakan Bootstrap 5
- **Modern UI** - Material design dengan tema yang bersih
- **Interactive Components** - Chart, DataTables, Form components
- **Navigation** - Sidebar dengan menu yang terorganisir
- **Widgets** - Dashboard widgets untuk statistik
- **Multiple Pages** - Berbagai halaman untuk kebutuhan admin

## Keamanan:

Semua route admin dilindungi dengan middleware `verifyToken`, sehingga hanya user yang sudah login yang dapat mengakses dashboard admin.

## Catatan:

Dashboard admin ini menggunakan tema Vali Admin yang dibangun dengan Bootstrap 5, SASS, dan Pug.js. Semua asset sudah dioptimasi dan siap digunakan. 