import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useSearchParams } from "react-router";
import { toast } from "sonner";
import ErrorLoadingCard from "@/components/ErrorLoadingCard";
import LastPageRedirect from "@/components/LastPageRedirect";
import Paginate from "@/components/Paginate";
import Spinner from "@/components/Spinner";
import CommentActions from "@/features/News/components/Comment/CommentActions";
import CommentCard from "@/features/News/components/Comment/CommentCard";
import {
  COMMENTS_PER_PAGE,
  useComments,
  useDeleteComment,
} from "@/features/News/hooks/useComments";
import type { NewsComment } from "@/features/News/types/news";
import {
  isPastLastPage,
  readPageParamOrLast,
  setPageParam,
} from "@/lib/utils/pageParam";
import { useConfirm } from "@/contexts/ConfirmContext";

interface CommentListProps {
  readonly articleId: string;
  // Commentaires de l'article, toutes pages comprises.
  readonly nbComment: number;
}

// Commentaires d'un article, du plus ancien au plus récent ; la page vit dans
// l'URL (`?page=2`, ou `?page=last` après un ajout).
export default function CommentList({
  articleId,
  nbComment,
}: CommentListProps) {
  const { t } = useTranslation("news-comment");
  const confirm = useConfirm();
  const [searchParams, setSearchParams] = useSearchParams();
  const { hash } = useLocation();
  const page = readPageParamOrLast(searchParams, nbComment, COMMENTS_PER_PAGE);
  const { data, isPending, isFetching, isError } = useComments(articleId, page);
  const deleteMutation = useDeleteComment();
  const isTargetShown =
    data?.items.some(({ id }) => hash === `#comment-${id}`) ?? false;

  // Un ajout ou une correction ramène au commentaire (#comment-<id>). Attendre
  // qu'il soit là : la page peut d'abord sortir du cache sans lui.
  useEffect(() => {
    if (!isTargetShown) return;
    document.getElementById(hash.slice(1))?.scrollIntoView?.({
      behavior: "smooth",
    });
  }, [hash, isTargetShown]);

  const handleDelete = async (comment: NewsComment) => {
    const confirmed = await confirm({
      title: t("confirm.delete"),
      confirmLabel: t("actions.delete"),
      destructive: true,
    });
    if (!confirmed) return;

    deleteMutation.mutate(comment.id, {
      onSuccess: () => toast.success(t("toast.deleteSuccess")),
      onError: () => toast.error(t("error.delete")),
    });
  };

  if (isPending) return <Spinner loading={isPending} />;
  if (isError) return <ErrorLoadingCard message={t("errors.loadComments")} />;

  if (isPastLastPage(page, data.totalPages)) {
    return (
      <LastPageRedirect totalPages={data.totalPages} isFetching={isFetching} />
    );
  }

  if (data.items.length === 0) {
    return (
      <p className="py-8 text-center text-muted-foreground">
        {t("comments.empty")}
      </p>
    );
  }

  const pagination = (
    <Paginate
      currentPage={page}
      pageCount={data.totalPages}
      onPageChange={(nextPage) =>
        setSearchParams((params) => setPageParam(params, nextPage), {
          preventScrollReset: true,
        })
      }
      previousLabel={t("comments.previous")}
      nextLabel={t("comments.next")}
    />
  );

  return (
    <div className="space-y-6">
      {pagination}
      {/* `overflow-clip` et non `overflow-hidden`, qui ignorerait le
          `scroll-mt-24` des ancres (voir PostList). */}
      <div className="overflow-clip rounded-xl border bg-card">
        <div
          aria-hidden="true"
          className="hidden border-b px-4 py-3 font-bold md:grid md:grid-cols-[10rem_1fr] md:gap-4"
        >
          <span>{t("comments.author")}</span>
          <span>{t("comments.header")}</span>
        </div>
        <ul aria-label={t("comments.label")}>
          {data.items.map((comment, index) => (
            <li key={comment.id}>
              <CommentCard
                id={`comment-${comment.id}`}
                comment={comment}
                isStriped={index % 2 === 0}
                actions={
                  <CommentActions
                    comment={comment}
                    page={page}
                    onDelete={handleDelete}
                    isDeleting={
                      deleteMutation.isPending &&
                      deleteMutation.variables === comment.id
                    }
                  />
                }
              />
            </li>
          ))}
        </ul>
      </div>
      {pagination}
    </div>
  );
}
