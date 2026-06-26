import { getInitials, getAvatarColor, formatDate } from '../../utils/helpers';

const UserDetail = ({ user }) => {
  const avatarColor = getAvatarColor(user.name);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className={`w-24 h-24 rounded-full ${avatarColor} flex items-center justify-center text-white font-bold text-3xl`}>
          {getInitials(user.name)}
        </div>
        <div className="text-center sm:text-left">
          <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
          <p className="text-gray-500 mt-1">{user.email}</p>
          <div className="flex flex-wrap gap-4 mt-4 justify-center sm:justify-start">
            <div className="bg-gray-50 px-4 py-2 rounded-lg">
              <p className="text-xs text-gray-500 uppercase tracking-wide">ID</p>
              <p className="font-semibold text-gray-900">#{user.id}</p>
            </div>
            <div className="bg-gray-50 px-4 py-2 rounded-lg">
              <p className="text-xs text-gray-500 uppercase tracking-wide">Bergabung</p>
              <p className="font-semibold text-gray-900">{formatDate(user.created_at)}</p>
            </div>
            {user.updated_at && user.updated_at !== user.created_at && (
              <div className="bg-gray-50 px-4 py-2 rounded-lg">
                <p className="text-xs text-gray-500 uppercase tracking-wide">Diperbarui</p>
                <p className="font-semibold text-gray-900">{formatDate(user.updated_at)}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;