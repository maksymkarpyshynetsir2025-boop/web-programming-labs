import PrimaryButton from './PrimaryButton';

function Hero() {
  return (
    <section className="hero">
      <h1>Ласкаво просимо до BUGDEX</h1>
      <p>
        Це не просто каталог комах — це світ, який хочеться досліджувати.
        Відкривай реальних комах, вивчай їхні здібності та збирай колекцію.
      </p>
      <PrimaryButton to="/bestiary">Розпочати дослідження</PrimaryButton>
    </section>
  );
}

export default Hero;