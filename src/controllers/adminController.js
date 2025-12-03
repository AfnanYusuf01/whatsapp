import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const showAdminDashboard = async (req, res) => {
  try {
    res.sendFile('dashboard.html', { root: './public/admin' });
  } catch (error) {
    console.error('Error showing admin dashboard:', error);
    res.status(500).send('Internal Server Error');
  }
};

export const showAdminPage = async (req, res) => {
  try {
    const page = req.params.page;
    const validPages = [
      'index', 'dashboard', 'blank-page', 'bootstrap-components', 
      'form-components', 'form-samples', 'table-basic', 'table-data-table',
      'ui-cards', 'widgets', 'page-login', 'page-lockscreen', 'page-user',
      'page-invoice', 'page-mailbox', 'page-error', 'docs'
    ];
    
    if (!validPages.includes(page)) {
      return res.status(404).send('Page not found');
    }
    
    res.sendFile(`${page}.html`, { root: './public/admin' });
  } catch (error) {
    console.error('Error showing admin page:', error);
    res.status(500).send('Internal Server Error');
  }
}; 