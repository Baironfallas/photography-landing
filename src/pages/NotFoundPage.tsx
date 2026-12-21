import PageLayout from "../components/layout/PageLayout";
import ButtonLink from "../components/ui/ButtonLink";

type NotFoundPageProps = {
  title?: string;
  message?: string;
};

const NotFoundPage = ({
  title = "Página no encontrada",
  message = "La página que buscas no existe o fue movida.",
}: NotFoundPageProps) => (
  <PageLayout>
    <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-6 pt-24 text-center">
      <h1 className="font-serif text-[44px] font-light">{title}</h1>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/60">{message}</p>
      <ButtonLink to="/" className="mt-8">
        Volver al inicio
      </ButtonLink>
    </div>
  </PageLayout>
);

export default NotFoundPage;
