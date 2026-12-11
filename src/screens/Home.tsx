import { useShape } from "../store";

// The TA homepage behind search (from the search enhancements prototype).
export function Home() {
  const s = useShape();
  const open = () => s.setScreen("search");
  return (
    <div className="page" id="page">
      <div className="page__bg"><img src="assets/banner.png" alt="" /></div>
      <header className="ta-header">
        <div className="ta-header__side ta-header__side--left">
          <button className="touch" onClick={s.notInPrototype} aria-label="Menu"><img src="assets/hamburger-icon.svg" alt="" /></button>
          <button className="touch" onClick={open} aria-label="Search"><img src="assets/search.svg" alt="" /></button>
        </div>
        <span className="ta-header__logo"><img src="assets/logo.svg" alt="Travel Associates" /></span>
        <div className="ta-header__side ta-header__side--right">
          <button className="touch" onClick={s.notInPrototype} aria-label="Wishlist"><img src="assets/wishlist-icon.svg" alt="" /></button>
          <button className="touch" onClick={s.notInPrototype} aria-label="My account">
            <span className="myacc" title="Signed in">
              <span className="w360">
                <span className="inner"><img src="assets/w360-inner-ring.svg" alt="" /></span>
                <span className="centre"><img src="assets/w360-centre-ring.svg" alt="" /></span>
                <span className="mark"><img src="assets/w360-mark.svg" alt="" /></span>
              </span>
              {s.signedIn ? <span className="avatar--initials">JD</span> : <span className="avatar"><img src="assets/person.svg" alt="" /></span>}
            </span>
          </button>
        </div>
      </header>
      <div className="page__content">
        <p className="page__heading">Find your next <em>one of a kind</em> luxury holiday with our expert advisors</p>
        <button className="page__search" onClick={open}>
          <span className="search__icon"><span><img src="assets/search-ai.svg" alt="" /></span></span>
          Where would you like to go?
        </button>
      </div>
    </div>
  );
}
