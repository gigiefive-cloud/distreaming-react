import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useUsers } from '../hooks/useUsers';
import UserDetail from '../components/User/UserDetail';
import Button from '../components/UI/Button';

const UserDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, loading, error, fetchUserById, clearUser } = useUsers();

  useEffect(() => {
    fetchUserById(id);
    return () => clearUser();
  }, [id, fetchUserById, clearUser]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-500">
          <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span>Memuat detail user...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-custom py-8">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p>{error}</p>
          <Button variant="outline" size="sm" onClick={() => fetchUserById(id)} className="mt-2">
            Coba Lagi
          </Button>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container-custom py-8">
        <p className="text-gray-500">User tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate(-1)}
        className="mb-6"
      >
        ← Kembali
      </Button>
      <UserDetail user={user} />
    </div>
  );
};

export default UserDetailPage;