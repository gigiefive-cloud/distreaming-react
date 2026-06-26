import { useAuth } from '../context/AuthContext';
import UserDetail from '../components/User/UserDetail';
import Button from '../components/UI/Button';

const Profile = () => {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="container-custom py-8">
        <p className="text-gray-500">Data user tidak tersedia.</p>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Profile Saya</h1>
        <Button variant="danger" size="sm" onClick={logout}>
          Logout
        </Button>
      </div>
      <UserDetail user={user} />
    </div>
  );
};

export default Profile;