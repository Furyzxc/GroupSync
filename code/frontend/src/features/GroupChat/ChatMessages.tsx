import {Message, MessageAvatar, MessageContent} from "@/components/ui/message.tsx";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar.tsx";
import {Bubble, BubbleContent, BubbleGroup} from "@/components/ui/bubble.tsx";
import {PlusIcon} from "lucide-react";
import {CardContent} from "@/components/ui/card.tsx";
import {Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle} from "@/components/ui/empty.tsx";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerViewport
} from "@/components/ui/message-scroller.tsx";
import { Button } from "@/components/ui/button.tsx";

export const ChatMessages = () => {
  const messages = []
  return <CardContent className="flex-1 overflow-hidden p-0">
    {messages.length == 1 ? (
      <Empty>
        <EmptyHeader>
          <EmptyMedia>
            <div className="flex -space-x-2 *:data-[slot=avatar]:size-12 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background *:data-[slot=avatar]:grayscale">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage
                  src="https://github.com/maxleiter.png"
                  alt="@maxleiter"
                />
                <AvatarFallback>LR</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarImage
                  src="https://github.com/evilrabbit.png"
                  alt="@evilrabbit"
                />
                <AvatarFallback>ER</AvatarFallback>
              </Avatar>
            </div>
          </EmptyMedia>
          <EmptyTitle>No Team Members</EmptyTitle>
          <EmptyDescription>
            Invite your team to collaborate on this project.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">
            <PlusIcon />
            Invite Members
          </Button>
        </EmptyContent>
      </Empty>

    ) : (
      <MessageScroller>
        <MessageScrollerViewport>
          <MessageScrollerContent
            // aria-busy={isBusy}
            className="p-(--card-spacing)"
          >
            {/*{messages.map((message) => (*/}
            <Message>
              <MessageAvatar>
                <Avatar>
                  <AvatarImage src="/avatars/03.png" alt="@avatar" />
                  <AvatarFallback>R</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <Bubble variant="muted">
                  <BubbleContent>
                    The build failed during dependency installation.
                  </BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
            <Message align="end">
              <MessageAvatar>
                <Avatar>
                  <AvatarImage src="/avatars/10.png" alt="@avatar" />
                  <AvatarFallback>R</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <Bubble>
                  <BubbleContent>Can you share the exact error?</BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>
            <Message>
              <MessageAvatar>
                <Avatar>
                  <AvatarImage src="/avatars/03.png" alt="@avatar" />
                  <AvatarFallback>R</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <BubbleGroup>
                  <Bubble variant="muted">
                    <BubbleContent>Here&apos;s the error from the logs</BubbleContent>
                  </Bubble>
                  <Bubble variant="muted">
                    <BubbleContent>
                      Something went wrong with the build. The libraries are not
                      installed correctly. Try running the build again.
                    </BubbleContent>
                  </Bubble>
                </BubbleGroup>
              </MessageContent>
            </Message>
            {/*))}*/}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    )}
  </CardContent>

}
