import { Link } from "react-router";
import PageLayout from "../components/layout/PageLayout";

type NotFoundPageProps = {
  title?: string;
  message?: string;
};

const NotFoundPage = ({
  title = "Página no encontrada",
  message = "La página que buscas no existe o fue movida.",
}: NotFoundPageProps) => (
  <PageLayout>
    <div className="mx-auto flex min-h-[60vh] max-w-5xl flex-col items-center justify-center px-6 pt-24 text-center">
      <h1 className="font-serif text-4xl font-light uppercase">{title}</h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/50">{message}</p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center border border-white/30 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors hover:bg-white hover:text-black"
      >
        Volver al inicio
      </Link>
    </div>
  </PageLayout>
);

export default NotFoundPage;
