import { Link } from "react-router";
import PageLayout from "../components/layout/PageLayout";

type NotFoundPageProps = {
  title?: string;
  message?: string;
};

const NotFoundPage = ({
  title = "Esta página no existe",
  message = "Puede que el enlace esté mal escrito o que la página se haya movido.",
}: NotFoundPageProps) => (
  <PageLayout>
    <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-center px-6 pt-24 md:px-10">
      <h1 className="font-wide text-[40px] font-bold leading-none md:text-[56px]">{title}</h1>
      <p className="mt-6 max-w-md text-[18px] text-paper/70">{message}</p>
      <Link to="/" className="mt-8 self-start underline decoration-gold decoration-2 underline-offset-8">
        Volver al inicio
      </Link>
    </div>
  </PageLayout>
);

export default NotFoundPage;
