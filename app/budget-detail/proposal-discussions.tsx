import {
  discussionEntries,
  meetingLabel,
  safeSourceUrl,
} from "./discussion-data";

export default function ProposalDiscussions({ records }: { records: unknown }) {
  const entries = discussionEntries(records);
  if (!entries.length) return null;

  return (
    <section aria-labelledby="discussion-heading" className="min-w-0">
      <h2
        id="discussion-heading"
        className="bg-brand-accent w-fit rounded-t-lg border-2 border-black px-2.5 py-1 font-bold text-white"
      >
        審議過程
      </h2>
      <div className="space-y-4 border-t border-black pt-4">
        <p className="text-sm text-neutral-500">
          依會議日期呈現相關討論，點選會議名稱可查看完整會議記錄。
        </p>
        {entries.map((entry, index) => {
          const url = safeSourceUrl(entry.meeting.meetingRecordUrl);
          const label = meetingLabel(entry);
          const confirmed = ["confirmed", "corrected"].includes(
            entry.outcomeConfirmation
          );
          return (
            <article
              key={entry.id}
              className="overflow-hidden rounded-lg border border-black/20"
            >
              <header className="flex flex-wrap items-start justify-between gap-3 bg-black/[0.03] px-4 py-4 md:px-5">
                <div className="min-w-0 space-y-2">
                  <h3 className="font-bold">
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-primary underline decoration-1 underline-offset-4"
                      >
                        {label}
                        <span className="ml-2 text-xs font-normal">
                          會議記錄 ↗
                        </span>
                      </a>
                    ) : (
                      label
                    )}
                  </h3>
                  <p className="text-sm text-neutral-500">
                    {[
                      entry.committee,
                      entry.caseNumber ? `第 ${entry.caseNumber} 案` : "",
                    ]
                      .filter(Boolean)
                      .join("・")}
                  </p>
                </div>
                {confirmed && entry.outcome && (
                  <p className="border-brand-accent text-brand-accent rounded border px-2 py-1 text-xs">
                    本次會議：{entry.outcome}
                  </p>
                )}
              </header>
              <details
                open={index === 0}
                className="group border-t border-black/10"
              >
                <summary className="cursor-pointer px-4 py-3 text-sm font-semibold md:px-5">
                  討論節錄
                </summary>
                <div className="space-y-5 px-4 pb-5 text-sm leading-8 md:px-5">
                  {entry.blocks.map((block, blockIndex) =>
                    block.type === "omission" ? (
                      <p
                        key={`omission-${blockIndex}`}
                        className="border-l-2 border-black/20 bg-black/[0.03] px-4 py-1 text-neutral-500"
                      >
                        <span aria-hidden="true">⋯⋯</span>{" "}
                        <span>
                          {block.reason === "document_boundary"
                            ? "（轉接另一份紀錄）"
                            : "（中略）"}
                        </span>
                      </p>
                    ) : (
                      <div key={`${block.paragraph_id}-${blockIndex}`}>
                        <p className="[overflow-wrap:anywhere] whitespace-pre-wrap">
                          {block.text.replace(
                            /\[image: image\d+\.jpg\]|\[\[IMAGE .*?\]\]/g,
                            "〔附圖見會議記錄〕"
                          )}
                        </p>
                        {block.images?.length ? (
                          <p className="mt-1 text-xs text-neutral-500">
                            此段附圖請見
                            {url ? (
                              <a
                                className="underline"
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                會議記錄
                              </a>
                            ) : (
                              "原始會議記錄"
                            )}
                            。
                          </p>
                        ) : null}
                      </div>
                    )
                  )}
                  <p className="border-t border-black/10 pt-3 text-xs leading-6 text-neutral-500">
                    以上為會議記錄節錄
                    {entry.blocks.some((block) => block.type === "omission")
                      ? "，「⋯⋯」表示中間有省略或轉接其他紀錄"
                      : ""}
                    。本次會議的處理結果請與頁面上方的審議結果分別參照。
                  </p>
                </div>
              </details>
            </article>
          );
        })}
      </div>
    </section>
  );
}
