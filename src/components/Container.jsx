import styled from 'styled-components'

const Cont = styled.div`
  max-inline-size: 80rem;
  margin: 0 auto;
  margin-block-start: 7rem;
  display: flex;
  align-items: center;
  gap: 2rem;
  flex-direction: column;
  padding-inline: 1.5rem;
  margin-block-end: 2rem;
  h2{
    text-align: center;
    font-size: 3rem;
    margin: 0;
    margin-block-end: 1rem;
  }

  div{
    display: flex;
    flex-direction: column;
    align-items: center;
    inline-size: 100%;
    max-inline-size: 37.5rem;

      label{
        text-align: start;
        display: block;
        inline-size: inherit;
        margin-block-end: .75rem;

        span{
          font-size: 1rem;
          color: #d7015a;
          ;
        }
      }

      input:-internal-autofill-selected{
        background-color: white !important;
      }

      .input-tick{
        display: flex;
        flex: auto;
        inline-size: auto;
      }

      .bar-tick{
        display: block;
        block-size: auto;
        background-color: #d7015a;
        width: auto;
        border-inline-start: 2px solid #f3bdd0;
        padding-block: 1rem;
        box-sizing: border-box;
      }

      .input-container{
        display: flex;
        flex-direction: row;
        border: 1px solid #a6a6a6;
        border-radius: .5rem;
        overflow: hidden;
        border: 1px solid #f1f1f1;
        border-radius: 16px;

        box-shadow:
          0 4px 12px rgba(0,0,0,.04),
          0 1px 3px rgba(0,0,0,.06);

        transition: all .2s ease;

        &:focus-within{
          border-color: #d7015a;
          box-shadow:
            0 0 0 4px rgba(215,1,90,.08),
        }
        
        span{
          background-color: #f8d8e3;
          display: flex;
          align-items: center;
          block-size: stretch;
          inline-size: 3rem;
          justify-content: center;
        }
      }

      .scanner-code{
        display: flex;
        flex-direction: row;
        inline-size: auto;
        align-items: center;
        padding-inline-end: 1rem;
        gap: .25rem;
        background: none;
        cursor: pointer;
        border: none;
        transition: all .2s;

        &:active{
          transform: scale(.9);
        }

        span:nth-child(1){
          background-color: transparent;
          width: 100%;
        }

        p{
          margin: 0;
        }
      }

      input{
        display: block;
        padding: 1rem;
        border: none;
        outline: none;
        inline-size: inherit;
        box-sizing: border-box;
        background: #fff;
      }
  }

  section{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    inline-size: 90%;
    max-inline-size: 37.5rem;
    padding: 0 .75rem;

    label{
      font-weight: 600;
      inline-size: auto;
      margin-block-end: 0;
      span{
        font-size: 1rem;
        color: #d7015a;
        ;
      }
    }
  }

  .label-wrong{
    font-weight: 600;
  }

  .actions{
    flex-wrap: wrap;
  }

  /* Two-column layout: stacked on mobile/tablet, side by side from laptop up */
  .layout,
  .form-column,
  .preview-column{
    gap: 2rem;
  }

  .preview-label{
    display: none;
  }

  @media (min-width: 1024px){
    /* Fill the screen below the navbar and center the content when it is shorter */
    min-block-size: calc(100dvh - 9rem);
    justify-content: center;

    .layout{
      flex-direction: row;
      /* Form and preview are vertically centered against each other */
      align-items: center;
      justify-content: center;
      max-inline-size: 72rem;
      gap: 4rem;
    }

    .form-column{
      flex: 1 1 0;
      max-inline-size: 37.5rem;
    }

    .preview-column{
      flex: 0 0 auto;
      inline-size: 24rem;
      max-inline-size: 24rem;
      gap: 1rem;
      position: sticky;
      top: 6.5rem;
      padding: 1.25rem;
      box-sizing: border-box;
      background-color: #fdf4f8;
      border: 1px solid #f8d8e3;
      border-radius: 1.5rem;
    }

    .preview-label{
      display: block;
      margin: 0;
      align-self: flex-start;
      font-size: .875rem;
      font-weight: 600;
      letter-spacing: .08em;
      text-transform: uppercase;
      color: #d7015a;
    }

    .preview-column .actions{
      inline-size: 100%;
      padding: 0;
      gap: .75rem;
      flex-wrap: nowrap;

      button{
        flex: 1 1 0;
        padding-inline: 1rem;
      }
    }
  }
`

const Container = ({children}) => {
  return (
    <Cont>
      {children}
    </Cont>
  )
}

export default Container