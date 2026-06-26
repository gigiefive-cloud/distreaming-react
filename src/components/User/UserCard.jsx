import { Link } from 'react-router-dom';
import Card from '../UI/Card';
import { getInitials, getAvatarColor, formatDate } from '../../utils/helpers';

const UserCard = ({ user }) => {
  const avatarColor = getAvatarColor(user.name);

  return (
    <Link to={`/users/${user.id}`}>
      <Card hover className="h-full">
        <div className="p-6 flex items-start gap-4">
          <div className={`w-12 h-12 rounded-full ${avatarColor} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
            {getInitials(user.name)}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-gray-900 truncate">{user.name}</h3>
            <p className="text-sm text-gray-500 truncate mt-0.5">{user.email}</p>
            <p className="text-xs text-gray-400 mt-2">
              Bergabung: {formatDate(user.created_at)}
            </p>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default UserCard;