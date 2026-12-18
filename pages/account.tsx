import './index.css';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Title } from '@/components/ui/title';
import type { Props } from './account.server';

export default function AccountPage({ viewer }: Props) {
  return (
    <AppShell active="account" viewer={viewer}>
      <Title size="h1">アカウント</Title>
      <section className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Title size="h3" as="h2">
            退会
          </Title>
          <p className="text-sm text-muted-foreground">アカウントを削除すると、発行した API キーはすべて使えなくなります。元に戻せません。</p>
        </div>
        <form
          method="post"
          action="/account/delete"
          onSubmit={(e) => {
            if (!confirm('アカウントを削除します。発行した API キーはすべて使えなくなります。よろしいですか？')) e.preventDefault();
          }}
        >
          <Button type="submit" variant="outline" className="h-11 rounded-full px-4 text-destructive hover:text-destructive">
            アカウントを削除する
          </Button>
        </form>
      </section>
    </AppShell>
  );
}
