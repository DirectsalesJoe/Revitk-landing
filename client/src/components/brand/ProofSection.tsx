import React from 'react';
import { Card, PLAYER_COLOR, Section, T } from '@/components/brand/ui';

/* Keep each account with its film. Company history is separate from client outcomes. */

const VideoCard: React.FC<{
    mediaId: string;
    headline: string;
    description: string;
}> = ({ mediaId, headline, description }) => {
    return (
        <Card className="overflow-hidden flex flex-col">
            <div className="aspect-video bg-black">
                 {/* @ts-ignore - Custom Element */}
                <wistia-player media-id={mediaId} aspect="1.7777777777777777" player-color={PLAYER_COLOR}></wistia-player>
            </div>
            <div className="p-6 md:p-7">
                <h3 className="text-xl md:text-[22px] font-extrabold tracking-[-0.015em] leading-tight text-ss-ink mb-3">{headline}</h3>
                <p className="text-[15px] text-ss-muted-paper leading-relaxed">{description}</p>
            </div>
        </Card>
    )
}

export const ProofSection: React.FC = () => {
  return (
    <Section first className="py-16 md:py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14 md:mb-16 max-w-4xl mx-auto">
            <h1 className={`${T.h1Page} mb-6`}>
                Will Sync Selling Work For My Business?
            </h1>
            <p className="text-lg md:text-xl font-semibold text-ss-proof mb-8">
                Which of these conversations sounds most like one your team has with a buyer?
            </p>
            <div className={`${T.body} mb-10 text-left max-w-3xl mx-auto`}>
                <p className="mb-4">If your reps ask a few questions and go straight into a demo, start with Maddy Cooper, founder of Flourish. She explains how she checked she’d understood the buyer’s problem before showing them how she’d solve it.</p>
                <p className="mb-6">Maddy reported more yeses inside the call, faster conversion and a shorter sales cycle. She was also changing her offer at the time.</p>
            </div>
            <div className="text-2xl md:text-3xl leading-[1.2] font-extrabold tracking-[-0.02em] text-white border-l-4 border-ss-yellow pl-6 py-2 inline-block text-left max-w-3xl">
                <a className={T.linkOnInk} href="https://youtu.be/CFyFa9la2dY?t=644" target="_blank" rel="noopener noreferrer">Watch Maddy explain what changed from 10:44</a>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <VideoCard
                mediaId="wpge7ym6pc"
                headline="Jordan on choosing a coach for founders"
                description="Jordan talks about working with Joe at FE Growth Partner, now called AI Acquisition."
            />
             <VideoCard
                mediaId="h4akkgj8si"
                headline="How Joe worked with graduates at Vohkus"
                description="Joe was head of sales enablement at Vohkus and was responsible for the graduate academy."
            />
             <VideoCard
                mediaId="iyot7g3u08"
                headline="What changed on sales calls at MORPH"
                description="Matěj Otýs explains how he felt about selling while running his own business and what helped him feel more confident on calls."
            />
             <VideoCard
                mediaId="iu0mwb1pri"
                headline="Steve’s experience at Red C Marketing"
                description="Steve talks about winning new clients for his marketing agency."
            />
             <VideoCard
                mediaId="38848fuss2"
                headline="What an experienced seller took from coaching"
                description="Hear which questions stood out to an experienced seller at Pipeline Formula."
            />
             <VideoCard
                mediaId="la5vjca3pm"
                headline="How Luke presents a quote at Swiftbrick"
                description="Luke Regan, a builder in Swindon, explains how he walks a customer through a quote and answers their questions."
            />
        </div>
        <p className="mt-10 text-center"><a className={T.linkOnInk} href="/offer#before-you-decide">How we work out your fee and what the programme guarantee covers</a></p>

      </div>
    </Section>
  );
};
