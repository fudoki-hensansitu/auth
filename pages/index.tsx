import '@radix-ui/themes/styles.css';
import '@workos-inc/widgets/styles.css';
import './index.css';
import './api-keys.css';
import { ApiKeys, WorkOsWidgets, type WorkOsWidgetsProps } from '@workos-inc/widgets';
import { WorkOsLocaleProvider } from '@workos-inc/widgets-i18n';
import { useCallback, useState } from 'react';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { Title } from '@/components/ui/title';
import type { Props } from './index.server';

const THEME: WorkOsWidgetsProps['theme'] = { accentColor: 'green', grayColor: 'sand', radius: 'medium', panelBackground: 'solid' };

const ELEMENTS: WorkOsWidgetsProps['elements'] = {
  primaryButton: { radius: 'full' },
  secondaryButton: { radius: 'full' },
  destructiveButton: { radius: 'full' },
};

function KeysUnavailable() {
  return (
    <div role="alert" className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-kincha bg-background px-5 py-4">
      <p>API キーの欄を開けませんでした。頁を読み込み直してください。</p>
      <Button variant="outline" size="lg" className="h-11 rounded-full border-foreground px-5" onClick={() => window.location.reload()}>
        読み込み直す
      </Button>
    </div>
  );
}

function KeysWidget() {
  const [failed, setFailed] = useState(false);
  const authToken = useCallback(async () => {
    const token = await fetch('/widget-token', { cache: 'no-store' })
      .then((res) => (res.ok ? (res.json() as Promise<{ token?: unknown }>) : null))
      .then((body) => (typeof body?.token === 'string' ? body.token : null))
      .catch(() => null);
    if (!token) {
      setFailed(true);
      throw new Error('widget token unavailable');
    }
    return token;
  }, []);

  if (failed) return <KeysUnavailable />;
  return (
    <WorkOsLocaleProvider locale="ja">
      <WorkOsWidgets theme={THEME} elements={ELEMENTS}>
        <ApiKeys authToken={authToken} scope="user" />
      </WorkOsWidgets>
    </WorkOsLocaleProvider>
  );
}

export default function ApiKeysPage({ viewer, unavailable }: Props) {
  if (unavailable) {
    return (
      <main className="mx-auto grid max-w-[720px] justify-items-start gap-4 px-4 py-8">
        <Title size="h1">API キー</Title>
        <p>ログインの確認ができませんでした。時間をおいて頁を読み込み直してください。</p>
      </main>
    );
  }
  if (!viewer) {
    return (
      <main className="mx-auto grid max-w-[720px] justify-items-start gap-4 px-4 py-8">
        <Title size="h1">API キーの発行</Title>
        <p>風土記などの API を呼ぶためのキーを発行します。Google アカウントでログインしてください。</p>
        <a className="inline-block rounded-lg bg-primary px-4 py-2 text-primary-foreground" href="/login">
          Google でログイン
        </a>
      </main>
    );
  }
  return (
    <AppShell active="keys" viewer={viewer}>
      <Title size="h1">API キー</Title>
      <p className="text-sm text-muted-foreground">発行したときに一度だけ表示します。</p>
      <div className="mt-4">
        <KeysWidget />
      </div>
    </AppShell>
  );
}
