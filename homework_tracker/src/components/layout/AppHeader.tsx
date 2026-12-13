import { Link } from "react-router";
import { formatToday } from "../../utils/taskStatus";
import Icon from "../ui/Icon";

export default function AppHeader() {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div>
          <Link to="/tasks" className="app-header__title">
            HomeworkTracker
          </Link>
          <p className="app-header__date">{formatToday()}</p>
        </div>

        <Link to="/tasks/new" className="btn btn--primary btn--raised">
          <Icon name="plus" size={20} />
          เพิ่มงานใหม่
        </Link>
      </div>
    </header>
  );
}
