import { useEffect } from 'react';
import { useUsers } from '../hooks/useUsers';
import UserCard from '../components/User/UserCard';
import Pagination from '../components/UI/Pagination';
import Button from '../components/UI/Button';

const UserList = () => {
  const { users, loading, error, pagination, fetchUsers, clearError } = useUsers();

  useEffect(() => {
    fetchUsers(1);
    return () => clearError();
  }, [fetchUsers, clearError]);

  const handlePageChange = (page) => {
    fetchUsers(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading && users.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-500">
          <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span>Memuat data user...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Daftar User</h1>
          <p className="text-gray-500 mt-1">
            Total {pagination.totalItems} user terdaftar
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          <p>{error}</p>
          <Button variant="outline" size="sm" onClick={() => fetchUsers(1)} className="mt-2">
            Coba Lagi
          </Button>
        </div>
      )}

      {!error && users.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500">Tidak ada user yang ditemukan.</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      <Pagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        hasNext={pagination.hasNext}
        hasPrev={pagination.hasPrev}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default UserList;