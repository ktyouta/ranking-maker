type Env = {
    BACKEND: Fetcher;
};

/**
 * バックエンドAPIへのプロキシ
 * フロントと同一オリジン配下で /api/* を受け、Service Binding 経由でバックエンドへ転送する
 * @param context
 * @returns
 */
export const onRequest: PagesFunction<Env> = async (context) => {
    return context.env.BACKEND.fetch(context.request);
};
