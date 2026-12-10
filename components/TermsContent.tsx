"use client";

import { SITE_NAME } from "@/lib/site";
import { useT } from "@/lib/i18n-client";

export default function TermsContent() {
  const t = useT();
  return (
    <div className="space-y-4 text-sm leading-relaxed">
      <h3 className="text-base font-bold">{t("{site} 利用規約", { site: t(SITE_NAME) })}</h3>

      <section>
        <h4 className="font-bold mb-1">{t("第1条（適用）")}</h4>
        <p>
          {t(
            "本規約は、本サービス（{site}、以下「本サイト」）の利用に関する条件を定めるものです。ユーザーは、本規約に同意した上で本サイトを利用するものとします。",
            { site: t(SITE_NAME) }
          )}
        </p>
        <p className="mt-1 text-mut">
          {t(
            "※ 期間限定イベント（ツイッタラー衆院選・参院選）は運営の自己満によるお遊び企画です。実在の政党・政治家・思想・選挙区・時事問題とは一切関係がなく、特定の立場を支持するものではありません。"
          )}
        </p>
      </section>

      <section>
        <h4 className="font-bold mb-1">{t("第2条（禁止事項）")}</h4>
        <p>{t("ユーザーは、本サイトの利用にあたり、以下の行為をしてはなりません。")}</p>
        <ul className="list-disc list-inside ml-2 mt-1 space-y-0.5">
          <li>{t("法令または公序良俗に違反する行為")}</li>
          <li>{t("犯罪行為に関連する行為")}</li>
          <li>{t("他のユーザーまたは第三者の権利を侵害する行為")}</li>
          <li>{t("誹謗中傷、嫌がらせ、脅迫等の行為")}</li>
          <li>{t("個人情報（住所・電話番号等）を晒す行為")}</li>
          <li>{t("本サイトの運営を妨害する行為")}</li>
          <li>{t("不正アクセス、またはこれを試みる行為")}</li>
          <li>{t("スパム行為、荒らし行為")}</li>
          <li>{t("自動化ツール等を使用した不正な投稿")}</li>
        </ul>
      </section>

      <section>
        <h4 className="font-bold mb-1">{t("第3条（投稿コンテンツ）")}</h4>
        <p>
          {t(
            "ユーザーが投稿したコメント・評価等のコンテンツに関する責任は、投稿したユーザー自身が負うものとします。運営者は、投稿内容について一切の責任を負いません。"
          )}
        </p>
      </section>

      <section>
        <h4 className="font-bold mb-1">{t("第4条（コンテンツの取り扱い）")}</h4>
        <p>
          {t(
            "当サイトは匿名・無法地帯です。誹謗中傷や悪口を含め、ユーザーが投稿したコンテンツはそのまま掲載し、思想・立場・内容を理由に削除・非表示にすることはありません。ただし、個人情報（住所・電話番号・本名等）の晒し、および殺害予告・爆破予告その他の犯罪予告に該当する投稿は削除します。"
          )}
        </p>
      </section>

      <section>
        <h4 className="font-bold mb-1">{t("第5条（免責事項）")}</h4>
        <p>
          {t(
            "本サイトは非公式のまとめサイトであり、X Corp. および評価対象の人物・団体とは一切関係ありません。本サイトの利用により生じた損害について、運営者は一切の責任を負いません。"
          )}
        </p>
      </section>

      <section>
        <h4 className="font-bold mb-1">{t("第6条（利用制限）")}</h4>
        <p>
          {t("運営者は、本規約に違反したユーザーに対して、事前の通知なく本サイトの利用を制限できるものとします。")}
        </p>
      </section>

      <section>
        <h4 className="font-bold mb-1">{t("第7条（発信者情報の開示請求への対応）")}</h4>
        <ul className="list-disc list-inside ml-2 mt-1 space-y-0.5">
          <li>
            {t("本サイトは、投稿者の匿名性を尊重し、投稿者のIPアドレス等のアクセス情報を取得・保存していません。")}
          </li>
          <li>
            {t("弁護士会照会その他法令に基づかない任意の開示請求（いわゆる任意開示請求）については、一切応じません。")}
          </li>
          <li>
            {t("裁判所の発信者情報開示命令その他法令に基づく手続により開示が命じられた場合は、法令に従い対応します。")}
          </li>
          <li>
            {t("当サイトは無法地帯です。ただし、個人情報の晒し・犯罪予告に該当する投稿のみ削除し、それ以外の投稿はそのまま掲載します。")}
          </li>
        </ul>
      </section>

      <section>
        <h4 className="font-bold mb-1">{t("第8条（変更）")}</h4>
        <p>
          {t(
            "運営者は、必要と判断した場合、ユーザーに通知することなく本規約を変更できるものとします。変更後の規約は本ページに掲載した時点から効力を生じます。"
          )}
        </p>
      </section>

      <section>
        <h4 className="font-bold mb-1">{t("第9条（特定商取引法に基づく表記）")}</h4>
        <ul className="list-disc pl-5 space-y-1">
          <li>{t("運営者: ヒカマーの十時間_mania（X: @maebahesioru2）")}</li>
          <li>{t("お問い合わせ: 管理スレッドへお願いします")}</li>
          <li>{t("対価: 当サイトの利用は無料です（有料の販売・課金はありません）")}</li>
          <li>{t("ドメインの登録情報は WHOIS で公開される範囲で開示されます")}</li>
        </ul>
      </section>
    </div>
  );
}
